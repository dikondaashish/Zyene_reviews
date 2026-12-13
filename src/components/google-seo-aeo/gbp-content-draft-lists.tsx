"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { hasUnfilledPlaceholder } from "@/lib/google/local-post-text";

export type ServiceDraft = { name: string; description: string };
export type PostDraft = {
    topicType: string;
    summary: string;
    rationale: string;
    published?: boolean;
};

type GbpContentDraftListsProps = {
    services: ServiceDraft[];
    posts: PostDraft[];
    publishingIndex: number | null;
    onPublishPost: (post: PostDraft, index: number) => void;
    onEditPost: (index: number, summary: string) => void;
};

export function GbpContentDraftLists({ services, posts, publishingIndex, onPublishPost, onEditPost }: GbpContentDraftListsProps) {
    return (
        <>
            {services.length > 0 ? (
                <ul className="space-y-3">
                    {services.map((service) => (
                        <li key={service.name} className="rounded-lg border p-3">
                            <p className="text-sm font-medium">{service.name}</p>
                            <p className="text-muted-foreground mt-1 text-sm">{service.description}</p>
                        </li>
                    ))}
                </ul>
            ) : null}

            {posts.length > 0 ? (
                <ul className="space-y-3">
                    {posts.map((post, index) => {
                        const needsDetails = hasUnfilledPlaceholder(post.summary);
                        return (
                            <li key={index} className="rounded-lg border p-3">
                                <Badge variant="secondary" className="text-xs">{post.topicType}</Badge>
                                <Textarea
                                    className="mt-2 text-sm"
                                    value={post.summary}
                                    disabled={post.published}
                                    aria-label="Post text"
                                    onChange={(event) => onEditPost(index, event.target.value)}
                                />
                                <p className="text-muted-foreground mt-1 text-xs">{post.rationale}</p>
                                {needsDetails && !post.published ? (
                                    <p className="mt-1 text-xs text-warning-foreground">Replace the {"{{…}}"} placeholders before publishing.</p>
                                ) : null}
                                <Button
                                    className="mt-2"
                                    size="sm"
                                    onClick={() => onPublishPost(post, index)}
                                    disabled={publishingIndex !== null || needsDetails || post.published}
                                >
                                    {post.published ? "Published" : publishingIndex === index ? "Publishing…" : "Publish to Google"}
                                </Button>
                            </li>
                        );
                    })}
                </ul>
            ) : null}
        </>
    );
}
