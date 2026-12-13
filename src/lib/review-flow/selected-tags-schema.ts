import { z } from "zod";

import { MAX_SELECTED_TAGS, MAX_STORED_TAG_LENGTH } from "@/lib/review-flow/tags-for-ai";

/** Tags as the review page sends them (see buildTagsSelected); shared by the track and draft APIs. */
export const selectedTagsSchema = z.array(z.string().max(MAX_STORED_TAG_LENGTH)).max(MAX_SELECTED_TAGS);
