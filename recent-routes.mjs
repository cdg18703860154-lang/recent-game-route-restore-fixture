const canonicalSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function restoreRecentRoutes(storedJson, catalogSlugs) {
  if (typeof storedJson !== 'string' || !Array.isArray(catalogSlugs)) return [];

  let savedSlugs;
  try {
    savedSlugs = JSON.parse(storedJson);
  } catch {
    return [];
  }
  if (!Array.isArray(savedSlugs)) return [];

  const allowedSlugs = new Set(
    catalogSlugs.filter((slug) => typeof slug === 'string' && canonicalSlug.test(slug)),
  );
  const recentSlugs = new Set();
  for (const savedSlug of savedSlugs) {
    if (typeof savedSlug !== 'string') continue;
    const slug = savedSlug.trim().toLowerCase();
    if (allowedSlugs.has(slug)) recentSlugs.add(slug);
  }

  return Array.from(recentSlugs, (slug) => `/play/${slug}`);
}
