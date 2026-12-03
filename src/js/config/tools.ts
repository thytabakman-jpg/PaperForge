import { resolveToolCategories } from './tool-catalog.mjs';

// The runtime and build-time tool links share one metadata authority.
export const categories = resolveToolCategories(import.meta.env.BASE_URL);
