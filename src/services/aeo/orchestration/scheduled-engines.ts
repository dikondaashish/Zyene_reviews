import type { AnswerEngineId } from "../engines/engine-types";

/**
 * Engines a scheduled (not manual) sampling run uses. The prompts page projects monthly cost
 * from this list too, so the meter matches what the scheduler actually spends.
 */
export const SCHEDULED_ENGINES: AnswerEngineId[] = ["gemini"];
