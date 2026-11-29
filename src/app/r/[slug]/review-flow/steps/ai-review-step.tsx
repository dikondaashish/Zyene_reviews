import { readableForeground } from "@/lib/design/contrast";
import {
    Loader2,
    Copy,
    ExternalLink,
    PenLine,
    ArrowLeft,
    Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface AiReviewStepProps {
    googleHeading?: string;
    googleSubheading?: string;
    reviewText: string;
    /** Drafting failed and this is the generic template: ask the customer to make it theirs. */
    draftIsTemplate?: boolean;
    isRedirecting: boolean;
    isSubmitting: boolean;
    progress: number;
    resolvedBrandColor: string;
    googleButtonText?: string;
    onReviewTextChange: (value: string) => void;
    onPostToGoogle: () => void;
    onBack: () => void;
}

export function AiReviewStep({
    googleHeading,
    googleSubheading,
    reviewText,
    draftIsTemplate = false,
    isRedirecting,
    isSubmitting,
    progress,
    resolvedBrandColor,
    googleButtonText,
    onReviewTextChange,
    onPostToGoogle,
    onBack,
}: AiReviewStepProps) {
    return (
        <div className="px-8 py-10 space-y-8 animate-in fade-in slide-in-from-right-4 duration-400">
            <div className="flex items-center gap-2">
                <div className="h-2 flex-1 bg-primary rounded-full" />
                <div className="h-2 flex-1 bg-primary rounded-full" />
                <div className="h-2 flex-1 bg-primary rounded-full" />
            </div>

            <div className="text-center space-y-1">
                <h2 className="text-xl font-bold text-foreground">
                    {googleHeading || "Would you post this on Google?"}
                </h2>
                <p className="text-muted-foreground text-sm">{googleSubheading || "Tap to edit, or post as-is"}</p>
            </div>

            <div className="relative">
                <div className="absolute -top-3 left-4 bg-background px-2">
                    <div className="flex items-center gap-1 text-xs font-semibold text-primary">
                        <PenLine className="size-3.5" aria-hidden="true" />
                        {draftIsTemplate ? "Starter text · make it yours" : "AI draft · edit freely"}
                    </div>
                </div>
                <textarea
                    aria-label="Your review — edit before copying to Google"
                    value={reviewText}
                    onChange={(e) => onReviewTextChange(e.target.value)}
                    className="w-full min-h-[140px] text-base p-4 pt-5 rounded-2xl border-2 border-primary/20 focus:border-primary focus:ring-0 outline-none resize-none transition-colors bg-primary/10 leading-relaxed dark:bg-primary/15 dark:text-foreground"
                />
                {draftIsTemplate && (
                    <p role="status" className="mt-2 text-xs text-muted-foreground">
                        We couldn&apos;t write a personal draft just now, so this is general starter text. Add a detail or two in your own words.
                    </p>
                )}
            </div>

            <button
                className={cn(
                    "w-full h-14 rounded-2xl text-base font-semibold transition-all duration-300 relative overflow-hidden",
                    isRedirecting
                        ? "bg-muted cursor-wait ring-0 dark:bg-accent"
                        : "text-primary-foreground shadow-lg hover:shadow-xl active:scale-[0.98]",
                    !isRedirecting && "disabled:opacity-60 disabled:cursor-not-allowed"
                )}
                style={{ color: isRedirecting ? undefined : readableForeground(resolvedBrandColor), backgroundColor: isRedirecting ? "var(--muted)" : resolvedBrandColor }}
                onClick={onPostToGoogle}
                disabled={isSubmitting || isRedirecting || !reviewText.trim()}
            >
                {isRedirecting ? (
                    <>
                        <div
                            className="absolute top-0 left-0 h-full bg-primary/20 z-0 ease-linear"
                            style={{
                                width: `${progress}%`,
                                transition: "width 2s linear",
                            }}
                        />

                        <div className="relative z-10 flex items-center justify-center gap-2 text-foreground animate-in fade-in duration-300">
                            <div className="bg-chart-2/15 text-chart-2 rounded-full p-0.5">
                                <Check className="size-4" />
                            </div>
                            <span className="text-sm font-medium">Review copied! Redirecting...</span>
                        </div>
                    </>
                ) : isSubmitting ? (
                    <Loader2 className="animate-spin size-5" />
                ) : (
                    <div className="flex items-center justify-center gap-2">
                        <Copy className="size-4" />
                        <span>{googleButtonText || "Copy & Go to Google"}</span>
                        <ExternalLink className="ml-1 size-4" />
                    </div>
                )}
            </button>

            <button
                className="flex items-center gap-1 text-muted-foreground text-sm hover:text-foreground transition-colors mx-auto"
                onClick={onBack}
            >
                <ArrowLeft className="size-3.5" />
                Back
            </button>
        </div>
    );
}
