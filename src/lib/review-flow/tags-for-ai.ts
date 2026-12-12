import { overallExperienceSentence, ratingToneInstruction } from "@/lib/review-flow/rating-tone";

export const EVERYTHING_TAG = "👍 Everything";
export const CUSTOM_TAG_PREFIX = "custom:";

export const MAX_CUSTOM_TAG_CHIPS = 4;
export const MAX_CUSTOM_TAG_LENGTH = 80;
/** Most tags one customer can send (presets + custom chips); the track and draft APIs accept this many. */
export const MAX_SELECTED_TAGS = 20;
/** Longest single stored tag the APIs accept: an emoji-prefixed business tag or `custom:` + a phrase. */
export const MAX_STORED_TAG_LENGTH = 200;
/** Preset picks leave room for every custom chip inside MAX_SELECTED_TAGS. */
export const MAX_PRESET_TAG_PICKS = MAX_SELECTED_TAGS - MAX_CUSTOM_TAG_CHIPS;

export type TagsForAiResult =
    | { mode: "everything" }
    | { mode: "specific"; presets: string[]; custom: string[] };

export function normalizeCustomTagInput(raw: string): string {
    return raw.trim().replace(/\s+/g, " ").slice(0, MAX_CUSTOM_TAG_LENGTH);
}

export function toCustomTagStored(value: string): string {
    return `${CUSTOM_TAG_PREFIX}${normalizeCustomTagInput(value)}`;
}

/** Combine preset selections and customer-entered chips for tracking / AI. */
export function buildTagsSelected(presetTags: string[], customTags: string[]): string[] {
    const custom = customTags.slice(0, MAX_CUSTOM_TAG_CHIPS).map((t) => toCustomTagStored(t));
    return [...presetTags.slice(0, MAX_SELECTED_TAGS - custom.length), ...custom];
}

export function tagsForAi(selected: string[]): TagsForAiResult {
    if (selected.includes(EVERYTHING_TAG)) {
        return { mode: "everything" };
    }

    const custom = selected.reduce<string[]>((acc, t) => {
        if (t.startsWith(CUSTOM_TAG_PREFIX)) {
            const value = t.slice(CUSTOM_TAG_PREFIX.length).trim();
            if (value) acc.push(value);
        }
        return acc;
    }, []);

    const presets = selected.reduce<string[]>((acc, t) => {
        if (!t.startsWith(CUSTOM_TAG_PREFIX) && t !== EVERYTHING_TAG) {
            const value = t.replace(/^[^\s]+\s/, "").trim();
            if (value) acc.push(value);
        }
        return acc;
    }, []);

    return { mode: "specific", presets, custom };
}

/** Cap tags sent to the model: custom phrases first (more specific), then presets. */
export function capTagsForPrompt(presets: string[], custom: string[], maxTotal = 6): { presets: string[]; custom: string[] } {
    const customCapped = custom.slice(0, MAX_CUSTOM_TAG_CHIPS);
    const presetSlots = Math.max(0, maxTotal - customCapped.length);
    return {
        custom: customCapped,
        presets: presets.slice(0, presetSlots),
    };
}

export function buildTagsPromptFragment(
    parsed: TagsForAiResult,
    rating: number
): string {
    if (parsed.mode === "everything") {
        // "Loved everything" only fits a high rating; a 3-star "everything" means liked it all, with reservations.
        return rating >= 4
            ? `The customer gave ${rating} stars and loved everything about their experience (all aspects of the visit).`
            : `The customer gave ${rating} stars and liked most aspects of the visit.${ratingToneInstruction(rating)}`;
    }

    const { presets, custom } = capTagsForPrompt(parsed.presets, parsed.custom);
    const parts: string[] = [`The customer gave ${rating} stars.`];

    if (custom.length > 0) {
        parts.push(
            `In their own words they especially appreciated: ${custom.join(", ")}. Weave these phrases in naturally and prefer them over generic labels.`
        );
    }
    if (presets.length > 0) {
        parts.push(`They also highlighted: ${presets.join(", ")}.`);
    }
    if (custom.length === 0 && presets.length === 0) {
        parts.push(overallExperienceSentence(rating));
    }

    return parts.join(" ") + ratingToneInstruction(rating);
}

/** What the customer picked, as plain words for the fallback ("Everything" -> "overall experience"). */
export function fallbackHighlights(selectedTags: string[]): string[] {
    const parsed = tagsForAi(selectedTags);
    if (parsed.mode === "everything") return ["overall experience"];
    return [...parsed.custom, ...parsed.presets];
}
