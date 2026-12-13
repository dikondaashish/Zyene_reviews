import { describe, expect, it } from "vitest";
import { loginNotice } from "@/lib/auth/login-notice";

describe("loginNotice", () => {
    it.each(["auth_callback_failed", "setup_failed", "account_not_created"])("explains error=%s", (code) => {
        expect(loginNotice(code, null)).toMatchObject({ tone: "error" });
    });
    it("confirms an added business", () => {
        expect(loginNotice(null, "business_added")).toMatchObject({ tone: "success", title: "Business added" });
    });
    it("stays quiet for unknown or missing codes", () => {
        expect(loginNotice(null, null)).toBeNull();
        expect(loginNotice("<script>", "nope")).toBeNull();
    });
});
