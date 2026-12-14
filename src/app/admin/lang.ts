import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { LANG_COOKIE, translator } from "./i18n";

/** The office's chosen panel language (Hindi unless they switched), as a translate function. */
export const adminT = cache(async () => translator((await cookies()).get(LANG_COOKIE)?.value === "en"));
