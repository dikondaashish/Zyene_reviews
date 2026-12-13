"use client";

import type { UseFormReturn } from "react-hook-form";

import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { NotificationFormFieldHelpTip } from "./notification-form-field-help-tip";
import type { NotificationFormValues } from "./notification-form-schema";

export function NotificationFormEmailFields({ form }: { form: UseFormReturn<NotificationFormValues> }) {
    return (
        <>
            <FormField
                control={form.control}
                name="email_enabled"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5 pr-2">
                            <div className="flex items-center gap-2">
                                <FormLabel className="text-base">Email alerts</FormLabel>
                                <NotificationFormFieldHelpTip label="What email alerts do">
                                    <p>
                                        Emails you <strong>right away</strong> about new reviews that need attention
                                        for <strong>this business</strong>: 1- and 2-star reviews, reviews our AI marks
                                        as urgent, and private feedback. Other reviews appear on your dashboard and in
                                        the weekly digest.
                                    </p>
                                </NotificationFormFieldHelpTip>
                            </div>
                            <FormDescription>Get an email for low-rated, urgent reviews and private feedback.</FormDescription>
                        </div>
                        <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                    </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="digest_enabled"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5 pr-2">
                            <div className="flex items-center gap-2">
                                <FormLabel className="text-base">Weekly digest</FormLabel>
                                <NotificationFormFieldHelpTip label="What the weekly digest is">
                                    <p>
                                        One summary email (usually Monday morning) with new reviews from the{" "}
                                        <strong>last 7 days</strong> and a short snapshot for this business. You can
                                        keep this on while turning off instant email alerts, or the other way
                                        around, they work independently.
                                    </p>
                                </NotificationFormFieldHelpTip>
                            </div>
                            <FormDescription>
                                Get a weekly email with new reviews from the past seven days (typically sent Monday
                                mornings).
                            </FormDescription>
                        </div>
                        <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                    </FormItem>
                )}
            />
        </>
    );
}
