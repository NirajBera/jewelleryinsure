/* Every word on the site, by language. Only server components read this: a page picks its language here and
   hands each client component just the strings it needs, so a visitor downloads one language, not both. */
import { en } from "./content/en";
import { hi } from "./content/hi";
import type { Content } from "./content/types";
import type { Lang } from "./lang";

export const content: Record<Lang, Content> = { en, hi };
