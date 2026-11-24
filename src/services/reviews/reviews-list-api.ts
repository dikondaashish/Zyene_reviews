import { reviewSearchFilter } from "@/lib/reviews/search-filter";
import { z } from "zod";
import { logger } from "@/lib/logger";
import { createClient } from "@/lib/db/supabase/server";
import { NextResponse, type NextRequest } from "next/server";
import { getActiveBusinessId } from "@/lib/auth/business-context";
import { countReviewsByStatus } from "@/lib/reviews/status-counts";

async function handleValidatedRequest(request: NextRequest) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { businessId } = await getActiveBusinessId();
    if (!businessId) {
        return NextResponse.json({ error: "No business found" }, { status: 404 });
    }

    const url = request.nextUrl;
    const input = z.object({
        q: z.string().max(200).optional(), type: z.enum(["public", "private"]).optional(),
        status: z.enum(["all", "needs_response", "responded", "ignored"]).optional(),
        rating: z.enum(["all", "1", "2", "3", "4", "5"]).optional(),
        sort: z.enum(["newest", "oldest", "highest", "lowest"]).optional(),
        page: z.coerce.number().int().min(1).max(100000).optional(),
    }).safeParse(Object.fromEntries(url.searchParams));
    if (!input.success) return NextResponse.json({ error: "Invalid review filters; search must be 200 characters or fewer" }, { status: 400 });
    const type = url.searchParams.get("type") || "public";
    const pageRaw = Number.parseInt(url.searchParams.get("page") || "1", 10);
    const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? pageRaw : 1;
    const pageSize = 20;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const [{ count: publicCount }, { count: privateCount }, statusCounts] = await Promise.all([
        supabase
            .from("reviews")
            .select("*", { count: "exact", head: true })
            .eq("business_id", businessId)
            .eq("is_visible", true),
        supabase
            .from("private_feedback")
            .select("*", { count: "exact", head: true })
            .eq("business_id", businessId),
        countReviewsByStatus(supabase, businessId),
    ]);

    let reviews: unknown[] = [];
    let count = 0;

    if (type === "private") {
        const { data, count: totalCount, error } = await supabase
            .from("private_feedback")
            .select(`
                *,
                review_requests (
                    customer_name,
                    customer_email,
                    customer_phone
                )
            `, { count: "exact" })
            .eq("business_id", businessId)
            .order("created_at", { ascending: false })
            .range(from, to);

        if (error) return NextResponse.json({ error: "Could not load reviews. Try again." }, { status: 503 });
        reviews = data || [];
        count = totalCount || 0;
    } else {
        let query = supabase
            .from("reviews")
            .select("*", { count: "exact" })
            .eq("business_id", businessId)
            .eq("is_visible", true);

        const searchFilter = reviewSearchFilter(input.data.q);
        if (searchFilter) query = query.or(searchFilter);
        const statusRaw = url.searchParams.get("status") || "all";
        const statusMap: Record<string, string> = {
            "needs_response": "pending",
            "responded": "responded",
            "ignored": "ignored",
        };

        if (statusRaw !== "all" && statusMap[statusRaw]) {
            query = query.eq("response_status", statusMap[statusRaw]);
        }

        const rating = url.searchParams.get("rating");
        if (rating && rating !== "all") {
            const r = Number.parseInt(rating, 10);
            if (Number.isFinite(r) && r >= 1 && r <= 5) {
                query = query.eq("rating", r);
            }
        }

        const sort = url.searchParams.get("sort") || "newest";
        if (sort === "newest") query = query.order("review_date", { ascending: false });
        else if (sort === "oldest") query = query.order("review_date", { ascending: true });
        else if (sort === "lowest") query = query.order("rating", { ascending: true });
        else if (sort === "highest") query = query.order("rating", { ascending: false });
        // Many reviews share a rating or date; without a unique tie-breaker Postgres may
        // order ties differently per page, so pages repeat and skip rows.
        if (sort === "lowest" || sort === "highest") query = query.order("review_date", { ascending: false });
        query = query.order("id", { ascending: true });

        query = query.range(from, to);

        const { data, count: totalCount, error } = await query;
        if (error) {
            logger.error({ err: error }, "[Reviews API] Failed to load reviews:");
        }
        if (error) return NextResponse.json({ error: "Could not load reviews. Try again." }, { status: 503 });
        reviews = data || [];
        count = totalCount || 0;
    }

    const totalPages = count ? Math.ceil(count / pageSize) : 0;

    return NextResponse.json(
        {
            reviews,
            count,
            totalPages,
            page,
            publicCount: publicCount || 0,
            privateCount: privateCount || 0,
            statusCounts,
        },
        {
            headers: {
                // The business comes from a cookie, not the URL: a browser-cached copy would show a
                // stale list after an action, or another business's reviews after a switch.
                "Cache-Control": "private, no-store",
            },
        }
    );
}

export async function handleReviewsList(request: NextRequest) {
    try { return await handleValidatedRequest(request); }
    catch { return NextResponse.json({ error: "The request could not be completed. Try again." }, { status: 503 }); }
}
