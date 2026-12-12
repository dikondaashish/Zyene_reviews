/** AI drafts mark facts we could not verify as {{placeholder}}; those must be filled before publishing. */
export function hasUnfilledPlaceholder(text: string): boolean {
    return /\{\{[^}]*\}\}/.test(text);
}

/**
 * Event and offer posts need structured fields (dates, coupon, terms) that drafts don't carry, and
 * Google rejects them without. Publishing as a standard update keeps the post's text intact.
 */
export const PUBLISHED_LOCAL_POST_TOPIC = "STANDARD";
