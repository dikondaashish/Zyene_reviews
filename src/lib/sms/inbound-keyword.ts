/** Twilio inbound SMS keywords (carrier opt-out vocabulary), matched loosely: "Stop." and " stop! " count. */
export type InboundSmsKeyword = "opt_out" | "opt_in" | "help" | null;

const OPT_OUT = new Set(["STOP", "STOPALL", "UNSUBSCRIBE", "CANCEL", "END", "QUIT", "REVOKE", "OPTOUT"]);
const OPT_IN = new Set(["START", "YES", "UNSTOP"]);
const HELP = new Set(["HELP", "INFO"]);

export function inboundSmsKeyword(body: string, optOutType?: "STOP" | "START" | "HELP"): InboundSmsKeyword {
    const word = (optOutType ?? body).toUpperCase().replace(/[^A-Z]/g, "");
    if (OPT_OUT.has(word)) return "opt_out";
    if (OPT_IN.has(word)) return "opt_in";
    if (HELP.has(word)) return "help";
    return null;
}
