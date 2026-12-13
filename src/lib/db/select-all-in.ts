import { fetchAllReviewRowsPaginated } from "@/lib/reviews/fetch-reviews-paginated";

/** Ids per `.in()` filter: keeps the request URL well under PostgREST's limits. */
const ID_CHUNK = 200;

type PageResult<T> = PromiseLike<{ data: T[] | null; error: { message: string } | null }>;

/**
 * Every row matching `column IN ids`, however many ids or rows: ids go in chunks and each chunk is
 * read page by page (one select stops at 1,000 rows). `runPage` must order by a unique column.
 * Throws on any query error so a scheduler never mistakes a failure for "nothing due".
 */
export async function selectAllIn<T extends Record<string, unknown>>(
    ids: readonly string[],
    label: string,
    runPage: (chunk: string[], from: number, to: number) => PageResult<T>,
): Promise<T[]> {
    const out: T[] = [];
    for (let i = 0; i < ids.length; i += ID_CHUNK) {
        const chunk = ids.slice(i, i + ID_CHUNK);
        const { data, error } = await fetchAllReviewRowsPaginated<T>(1000, (from, to) => runPage(chunk, from, to));
        if (error) throw new Error(`${label} query failed: ${error.message}`);
        out.push(...data);
    }
    return out;
}

/** Every row of a query, page by page; throws on error. `runPage` must order by a unique column. */
export async function selectAllPaged<T extends Record<string, unknown>>(
    label: string,
    runPage: (from: number, to: number) => PageResult<T>,
): Promise<T[]> {
    const { data, error } = await fetchAllReviewRowsPaginated<T>(1000, runPage);
    if (error) throw new Error(`${label} query failed: ${error.message}`);
    return data;
}
