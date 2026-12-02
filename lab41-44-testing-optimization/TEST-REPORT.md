# Lab 41-44: Cross-browser / Responsive Test & Optimization Report

## Cross-browser matrix
| Browser | Version | Layout OK | Images OK | Issues |
|---------|---------|-----------|-----------|--------|
| Chrome | | | | |
| Firefox | | | | |
| Edge | | | | |
| Safari / Mobile | | | | |

## Responsive check (DevTools -> Ctrl+Shift+M)
360px / 768px / 1024px / 1440px: note any overflow or overlap.

## Optimisation applied
- [x] `width`/`height` on images (prevents layout shift)
- [x] `loading="lazy"` on below-the-fold images
- [x] CSS minified, `defer` on scripts
- [x] Preload critical CSS
- [ ] Convert photos to WebP/AVIF, resize to display size
- [ ] Enable gzip/brotli on the host (GitHub Pages does this)

## Lighthouse (Chrome DevTools -> Lighthouse)
| Metric | Before | After |
|--------|--------|-------|
| Performance | | |
| Accessibility | | |
| Best Practices | | |
| SEO | | |
