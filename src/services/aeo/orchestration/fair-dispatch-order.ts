import type { DispatchRequest } from "./run-plan";

/**
 * Choosing which units a short balance pays for.
 *
 * The plan is built engine-major (every unit for engine A, then engine B), so
 * cutting it to what the balance affords used to fund the same prompts on the
 * first engine every time and starve everything else. These helpers make the
 * cut fair and deterministic:
 *
 * 1. prompts arrive least-recently-sampled first (orderPromptsBySamplingAge),
 * 2. within an engine, every prompt's first attempt comes before any repeat,
 * 3. engines take turns, so each engine gets a share of the funded units.
 */

/** Oldest sample first; never-sampled prompts lead. Ties keep the input order. */
export function orderPromptsBySamplingAge<T extends { promptId: string }>(
    prompts: readonly T[],
    lastSampledAt: ReadonlyMap<string, string>
): T[] {
    return prompts
        .map((prompt, index) => ({ prompt, index, at: lastSampledAt.get(prompt.promptId) ?? null }))
        .sort((a, b) => {
            if (a.at !== b.at) {
                if (a.at === null) return -1;
                if (b.at === null) return 1;
                return a.at < b.at ? -1 : 1;
            }
            return a.index - b.index;
        })
        .map((entry) => entry.prompt);
}

/** Round-robin across engines, first attempts before repeats within each engine. */
export function interleaveDispatches(dispatches: readonly DispatchRequest[]): DispatchRequest[] {
    const byEngine = new Map<string, { d: DispatchRequest; index: number }[]>();
    dispatches.forEach((d, index) => {
        const lane = byEngine.get(d.engineId) ?? [];
        lane.push({ d, index });
        byEngine.set(d.engineId, lane);
    });

    const lanes = [...byEngine.values()].map((lane) =>
        lane.sort((a, b) => a.d.attempt - b.d.attempt || a.index - b.index).map((e) => e.d)
    );

    const out: DispatchRequest[] = [];
    const longest = Math.max(0, ...lanes.map((lane) => lane.length));
    for (let i = 0; i < longest; i += 1) {
        for (const lane of lanes) {
            if (i < lane.length) out.push(lane[i]);
        }
    }
    return out;
}

/** The units a balance of `affordable` tests pays for; null means unmetered. */
export function fundDispatches(
    dispatches: readonly DispatchRequest[],
    affordable: number | null
): DispatchRequest[] {
    const ordered = interleaveDispatches(dispatches);
    return affordable === null ? ordered : ordered.slice(0, Math.max(0, affordable));
}
