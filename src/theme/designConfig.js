/**
 * Brand asset selection.
 * To preview another logo set, change ACTIVE_LOGO_SET (for example 1 -> 2).
 * Add future sets to Logo/<number> and public/brand/<number> using the same filenames.
 */
export const ACTIVE_LOGO_SET = 1

// Keep these names aligned across Logo/<number> and public/brand/<number>.
// A future logo variant only needs a new numbered entry plus its asset folder.
export const LOGO_ASSET_MAP = {
  1: {
    horizontal: 'logo-horizontal.webp',
    horizontalDark: 'logo-horizontal-dark.webp',
    horizontalCompact: 'logo-horizontal-compact.webp',
    horizontalCompactDark: 'logo-horizontal-compact-dark.webp',
    stacked: 'logo-stacked.webp',
    stackedDark: 'logo-stacked-dark.webp',
    symbol: 'logo-symbol.webp',
    appIcon: 'app-icon-1024.webp',
    favicon: 'favicon.ico',
    favicon16: 'favicon-16.png',
    favicon32: 'favicon-32.png',
    favicon48: 'favicon-48.png',
    favicon64: 'favicon-64.png',
    favicon180: 'favicon-180.png',
    favicon192: 'favicon-192.png',
    favicon512: 'favicon-512.png',
    manifest: 'site.webmanifest'
  },
  2: {
    horizontal: 'logo-horizontal.webp',
    horizontalDark: 'logo-horizontal-dark.webp',
    horizontalCompact: 'logo-horizontal-compact.webp',
    horizontalCompactDark: 'logo-horizontal-compact-dark.webp',
    stacked: 'logo-stacked.webp',
    stackedDark: 'logo-stacked-dark.webp',
    symbol: 'logo-symbol.webp',
    appIcon: 'app-icon-1024.webp',
    favicon: 'favicon.ico',
    favicon16: 'favicon-16.png',
    favicon32: 'favicon-32.png',
    favicon48: 'favicon-48.png',
    favicon64: 'favicon-64.png',
    favicon180: 'favicon-180.png',
    favicon192: 'favicon-192.png',
    favicon512: 'favicon-512.png',
    manifest: 'site.webmanifest'
  }
}

export function brandAsset(assetKey) {
  const fileName = LOGO_ASSET_MAP[ACTIVE_LOGO_SET]?.[assetKey]
  if (!fileName) throw new Error(`Unknown VESILA brand asset: ${assetKey}`)
  return `/brand/${ACTIVE_LOGO_SET}/${fileName}`
}
