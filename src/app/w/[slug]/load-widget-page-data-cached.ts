import { logger } from "@/lib/logger";
import { redis } from "@/lib/db/redis";
import { loadWidgetPageData, type WidgetPageData } from "@/app/w/[slug]/load-widget-page-data";

/** New reviews show up in embeds within this long. */
const WIDGET_CACHE_TTL_S = 300;

/**
 * The widget is embedded on customer sites and was rebuilt from the database on every page
 * view. Its data is public and the same for every visitor, so it is cached briefly in Redis.
 * Cache errors never break the widget: it falls back to a direct load.
 */
export async function loadWidgetPageDataCached(slug: string, widgetType: string, configurable: boolean): Promise<WidgetPageData> {
    const key = `widget-page:v1:${slug.toLowerCase()}:${widgetType}:${configurable ? 1 : 0}`;
    try {
        const cached = await redis.get<WidgetPageData>(key);
        if (cached && typeof cached === "object" && "kind" in cached) return cached;
    } catch (err) {
        logger.warn({ err }, "[widget] cache read failed");
    }
    const data = await loadWidgetPageData(slug, widgetType, configurable);
    try {
        await redis.set(key, data, { ex: WIDGET_CACHE_TTL_S });
    } catch (err) {
        logger.warn({ err }, "[widget] cache write failed");
    }
    return data;
}
