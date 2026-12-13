import { describe, expect, it } from "vitest";

import {
    fundDispatches,
    interleaveDispatches,
    orderPromptsBySamplingAge,
} from "@/services/aeo/orchestration/fair-dispatch-order";
import type { DispatchRequest } from "@/services/aeo/orchestration/run-plan";
import type { AnswerEngineId } from "@/services/aeo/engines/engine-types";

function unit(engineId: AnswerEngineId, promptId: string, attempt = 1): DispatchRequest {
    return {
        runId: "r",
        businessId: "b",
        organizationId: "o",
        promptId,
        promptText: promptId,
        engineId,
        attempt,
        locale: { country: "US", language: "en" },
        usageDate: "2026-11-24",
        overageAuthorised: false,
        requestedUnits: 1,
    };
}

const key = (d: DispatchRequest) => `${d.engineId}:${d.promptId}:${d.attempt}`;

describe("orderPromptsBySamplingAge", () => {
    it("puts never-sampled prompts first, then the oldest sample", () => {
        const prompts = [{ promptId: "a" }, { promptId: "b" }, { promptId: "c" }, { promptId: "d" }];
        const last = new Map([
            ["a", "2026-11-23T00:00:00Z"],
            ["b", "2026-11-01T00:00:00Z"],
        ]);
        expect(orderPromptsBySamplingAge(prompts, last).map((p) => p.promptId)).toEqual(["c", "d", "b", "a"]);
    });
});

describe("fundDispatches", () => {
    const plan = [
        unit("gemini", "p1"),
        unit("gemini", "p2"),
        unit("gemini", "p3"),
        unit("perplexity", "p1"),
        unit("perplexity", "p2"),
        unit("perplexity", "p3"),
    ];

    it("shares a short balance across engines instead of the first engine only", () => {
        expect(fundDispatches(plan, 4).map(key)).toEqual([
            "gemini:p1:1",
            "perplexity:p1:1",
            "gemini:p2:1",
            "perplexity:p2:1",
        ]);
    });

    it("keeps every unit when billing is unmetered", () => {
        expect(fundDispatches(plan, null)).toHaveLength(6);
        expect(fundDispatches(plan, 0)).toHaveLength(0);
    });

    it("funds every prompt's first attempt before any repeat", () => {
        const repeated = [unit("gemini", "p1", 1), unit("gemini", "p1", 2), unit("gemini", "p2", 1), unit("gemini", "p2", 2)];
        expect(interleaveDispatches(repeated).map(key)).toEqual([
            "gemini:p1:1",
            "gemini:p2:1",
            "gemini:p1:2",
            "gemini:p2:2",
        ]);
    });
});
