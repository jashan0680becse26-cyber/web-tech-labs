# Lab 49-52: Website Maintenance Checklist (CO6)

## 1. Update content
- [ ] Edit text/images in the deployed repo, commit with a clear message
- [ ] `git add . && git commit -m "Update event dates" && git push`

## 2. Broken links
- [ ] Click every nav and footer link
- [ ] DevTools -> Network: look for 404s
- [ ] Tool: https://validator.w3.org/checklink

## 3. Validate
- [ ] HTML: https://validator.w3.org
- [ ] CSS: https://jigsaw.w3.org/css-validator

## 4. Accessibility
- [ ] Every image has meaningful `alt`
- [ ] Every input has a `<label>`
- [ ] Tab through the page: focus is visible and in logical order
- [ ] Text contrast >= 4.5:1
- [ ] Lighthouse Accessibility score recorded

## 5. Responsive
- [ ] 360px, 768px, 1024px, 1440px checked in DevTools device mode
- [ ] No horizontal scrolling on mobile

## Log
| Date | Change made | Issue found | Fixed? |
|------|-------------|-------------|--------|
