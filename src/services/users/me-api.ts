import { logger } from "@/lib/logger";
import { createClient } from "@/lib/db/supabase/server";
import { createAdminClient } from "@/lib/db/supabase/admin";
import { requireUser } from "@/app/api/_shared/auth";
import { ApiRouteError, toApiError } from "@/app/api/_shared/errors";
import { apiOk, apiError } from "@/app/api/_shared/responses";
import { applyAccountDeletion, planAccountDeletion } from "./account-deletion-plan";
import { updateProfileSchema } from "./me-schema";

export async function handleUserMePatch(request: Request) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return apiError("Unauthorized", { status: 401 });
    }

    const parsed = updateProfileSchema.safeParse(await request.json());
    if (!parsed.success) {
        return apiError(parsed.error.issues[0].message, { status: 400 });
    }
    const body = parsed.data;

    const { data, error } = await supabase.auth.updateUser({
        data: { full_name: body.full_name },
    });

    if (error) {
        return apiError("Internal Server Error", { status: 500 });
    }

    // Teammates, invite emails and activity read the profile row, not auth metadata.
    const { error: profileError } = await supabase
        .from("users")
        .update({ full_name: body.full_name })
        .eq("id", user.id);
    if (profileError) {
        logger.error({ err: profileError }, "[PATCH /api/users/me] Profile name update failed");
        return apiError("Your name could not be saved. Please try again.", { status: 500 });
    }

    return apiOk(data.user);
}

/**
 * Permanently delete the authenticated user.
 */
export async function handleUserMeDelete() {
    try {
        const { user } = await requireUser();
        const admin = createAdminClient();

        const steps = await planAccountDeletion(admin, user.id);
        await applyAccountDeletion(admin, user.id, steps);

        const { error: authDelErr } = await admin.auth.admin.deleteUser(user.id);
        if (authDelErr) {
            throw new ApiRouteError(authDelErr.message || "Failed to delete auth user", {
                status: 500,
                code: "AUTH_DELETE_FAILED",
            });
        }

        try {
            const { redis } = await import("@/lib/db/redis");
            await redis.del(`user_businesses:${user.id}`);
        } catch (e) {
            logger.error({ err: e }, "[DELETE /api/users/me] Redis cache purge failed:");
        }

        return apiOk({ deleted: true });
    } catch (err) {
        const e = toApiError(err);
        return apiError(e.message, { status: e.status, code: e.code, details: e.details });
    }
}
