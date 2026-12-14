# VESILA logo sets

- `1/` contains the original assets from the `Logo` folder.
- `2/` contains the alternate assets from the former `Logo2` folder.
- Both numbered folders retain their full original asset collections.

The app serves the shared web assets from `public/brand/1/` and `public/brand/2/`.
Keep these filenames aligned when adding a new set:

`logo-horizontal.webp`, `logo-horizontal-dark.webp`, `logo-horizontal-compact.webp`,
`logo-horizontal-compact-dark.webp`, `logo-stacked.webp`, `logo-stacked-dark.webp`,
`logo-symbol.webp`, `app-icon-1024.webp`, `favicon.ico`, and the `favicon-*.png` sizes.

To switch the web branding, change `ACTIVE_LOGO_SET` in `src/theme/designConfig.js`.
For a future set, add its source files under `Logo/<number>/`, copy the shared web
assets to `public/brand/<number>/`, then change the number in that one config file.
