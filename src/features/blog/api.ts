import { hc } from "hono/client";
import type { ApiFetch } from "../_/api";
import type { blogs } from "./server";

export const createBlogApi = (fetch: ApiFetch) => hc<typeof blogs>("/api/blogs", { fetch });
