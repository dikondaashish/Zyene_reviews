import type { createAdminClient } from "@/lib/db/supabase/admin";
import { refreshCloverAccessToken } from "@/services/clover/api-client";
import { acquireLock, releaseLock } from "@/lib/db/redis-lock";

type Admin = ReturnType<typeof createAdminClient>;

export type CloverTokenConnection = {
    id: string;
    access_token_encrypted: string;
    refresh_token_encrypted: string | null;
    access_token_expires_at: string | null;
};

/** Plain access token for a connection, refreshing it first when it is (nearly) expired. */
export async function decryptCloverAccessToken(
    admin: Admin,
    connection: CloverTokenConnection,
): Promise<string> {
    const expiresAt = connection.access_token_expires_at
        ? new Date(connection.access_token_expires_at).getTime()
        : null;
    const expired = expiresAt != null && expiresAt < Date.now() + 60_000;

    if (expired && connection.refresh_token_encrypted) return refreshOnce(admin, connection);
    return decryptAccess(admin, connection.access_token_encrypted);
}

async function decryptAccess(admin: Admin, ciphertext: string): Promise<string> {
    const { data: accessPlain, error } = await admin.rpc("decrypt_token", { ciphertext });
    if (error || !accessPlain) throw error ?? new Error("decrypt access failed");
    return accessPlain;
}

const isFresh = (row: { access_token_expires_at: string | null } | null) =>
    Boolean(row?.access_token_expires_at && new Date(row.access_token_expires_at).getTime() > Date.now() + 60_000);

async function readConnection(admin: Admin, id: string): Promise<CloverTokenConnection | null> {
    const { data } = await admin.from("clover_connections")
        .select("id, access_token_encrypted, refresh_token_encrypted, access_token_expires_at").eq("id", id).maybeSingle();
    return (data as CloverTokenConnection | null) ?? null;
}

/**
 * Clover refresh tokens are single-use: when several payments arrive together after expiry, only
 * one may refresh. The others wait for its new token instead of burning the old refresh token.
 */
async function refreshOnce(admin: Admin, connection: CloverTokenConnection): Promise<string> {
    const lockKey = `clover-token-refresh:${connection.id}`;
    const locked = await acquireLock(lockKey, 30).catch(() => true); // Redis down: refresh as before
    if (!locked) {
        for (let attempt = 0; attempt < 10; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 500));
            const latest = await readConnection(admin, connection.id);
            if (latest && isFresh(latest)) return decryptAccess(admin, latest.access_token_encrypted);
        }
        throw new Error("Clover token refresh is still in progress");
    }
    try {
        // Someone may have refreshed between our read and the lock.
        const latest = (await readConnection(admin, connection.id)) ?? connection;
        if (isFresh(latest)) return decryptAccess(admin, latest.access_token_encrypted);
        const refreshCipher = latest.refresh_token_encrypted ?? connection.refresh_token_encrypted;
        if (!refreshCipher) throw new Error("Clover refresh token missing");
        const { data: refreshPlain, error } = await admin.rpc("decrypt_token", { ciphertext: refreshCipher });
        if (error || !refreshPlain) throw error ?? new Error("decrypt refresh failed");
        return await refreshCloverAccessToken(admin, connection.id, refreshPlain);
    } finally {
        await releaseLock(lockKey);
    }
}
