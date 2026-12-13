"use client";

import * as React from "react";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GbpContentDraftLists, type PostDraft, type ServiceDraft } from "./gbp-content-draft-lists";

/**
 * F6.6 - the services and posts arms of the GBP optimizer, alongside the
 * description card that already shipped.
 *
 * Post drafts are editable; one is only published to the live listing after
 * its {{placeholders}} are filled and the owner confirms.
 */
export function GbpContentOptimizerCard({ businessId, topKeywords }: { businessId: string; topKeywords: string[] }) {
    const [pending, setPending] = React.useState<"services" | "posts" | null>(null);
    const [services, setServices] = React.useState<ServiceDraft[]>([]);
    const [posts, setPosts] = React.useState<PostDraft[]>([]);
    const [publishingIndex, setPublishingIndex] = React.useState<number | null>(null);

    async function generate(surface: "services" | "posts") {
        setPending(surface);
        try {
            const res = await fetch("/api/ai/optimize-gbp-content", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ businessId, surface, topKeywords }),
            });
            const body = await res.json();
            if (!res.ok) {
                toast.error(body?.error ?? "Could not generate content.");
                return;
            }
            if (surface === "services") setServices(body.data?.services ?? []);
            else setPosts(body.data?.posts ?? []);
        } catch {
            toast.error("Could not reach the optimizer.");
        } finally {
            setPending(null);
        }
    }

    async function publishPost(post: PostDraft, index: number) {
        if (!window.confirm("Publish this post to your live Google Business Profile now?")) return;
        setPublishingIndex(index);
        try {
            const response = await fetch("/api/google/local-posts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    businessId,
                    summary: post.summary,
                    topicType: post.topicType,
                }),
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error ?? "Publish failed");
            setPosts((current) => current.map((p, i) => (i === index ? { ...p, published: true } : p)));
            toast.success("Post published to Google.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Publish failed");
        } finally {
            setPublishingIndex(null);
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="ui-card-title">Services &amp; Google posts</CardTitle>
                <CardDescription>
                    Drafts built from your real Google category and the services you already list. Anything we cannot
                    verify comes back as a <code>{"{{placeholder}}"}</code> for you to fill. Publishing always requires
                    a separate confirmation.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => generate("services")}
                        disabled={pending !== null}
                    >
                        <Sparkles className="mr-2 size-4" />
                        {pending === "services" ? "Writing…" : "Describe my services"}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => generate("posts")} disabled={pending !== null}>
                        <Sparkles className="mr-2 size-4" />
                        {pending === "posts" ? "Drafting…" : "Draft posts"}
                    </Button>
                </div>

                <GbpContentDraftLists
                    services={services}
                    posts={posts}
                    publishingIndex={publishingIndex}
                    onPublishPost={publishPost}
                    onEditPost={(index, summary) =>
                        setPosts((current) => current.map((p, i) => (i === index ? { ...p, summary } : p)))
                    }
                />
            </CardContent>
        </Card>
    );
}
