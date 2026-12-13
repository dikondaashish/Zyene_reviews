"use client";

import {
    Card,
    CardContent,
    CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BrandLogoTile } from "@/components/integrations/brand-logo-tile";

interface PlaceholderCardProps {
    name: string;
    description: string;
    /** Brand domain for the logo tile. */
    logoDomain: string;
    accentColor?: string;
}

export function PlaceholderCard({
    name,
    description,
    logoDomain,
    accentColor = "bg-muted-foreground",
}: PlaceholderCardProps) {
    const [requested, setRequested] = useState(false);
    const [saving, setSaving] = useState(false);
    // Recorded server-side (integration.interest event); the toast used to be all it did.
    const handleNotify = async () => {
        setSaving(true);
        try {
            const res = await fetch("/api/integrations/interest", {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ integration: name }),
            });
            if (!res.ok) throw new Error();
            setRequested(true);
            toast.success(`Thanks, we'll email you when ${name} is available.`, { icon: <Bell className="size-4" /> });
        } catch {
            toast.error("We couldn't save that. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <Card className="relative overflow-hidden border-dashed opacity-75 hover:opacity-100 transition-all duration-300 group">
            {/* Accent bar */}
            <div className={`h-1 ${accentColor} w-full opacity-40 group-hover:opacity-70 transition-opacity`} />

            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <BrandLogoTile domain={logoDomain} name={name} />
                        <div>
                            <p className="font-semibold text-sm">{name}</p>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                {description}
                            </p>
                        </div>
                    </div>
                    <Badge
                        variant="secondary"
                        className="gap-1 text-[10px] shrink-0 font-medium"
                    >
                        <Clock className="size-3" />
                        Coming Soon
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="pt-0">
                <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs h-8"
                    onClick={() => void handleNotify()}
                    disabled={requested || saving}
                >
                    <Bell className="mr-1.5 size-3" />
                    {requested ? "We'll let you know" : "Notify Me When Available"}
                </Button>
            </CardContent>
        </Card>
    );
}
