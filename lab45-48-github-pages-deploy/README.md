# Lab 45-48: Deploy a Static Site on GitHub Pages (CO6)

1. Create a GitHub account and a **new public repository**, e.g. `web-tech-labs` (or `username.github.io` for a root site).
2. Put `index.html` in the repository root (or in a folder, then choose it in step 6).
3. Using Git:
```bash
git init
git add .
git commit -m "Initial commit: website files"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```
   (Or use GitHub web: **Add file -> Upload files**.)
4. Open **Settings -> Pages**.
5. Under **Build and deployment -> Source**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/ (root)** (or **/docs**), click **Save**.
7. Wait 1-2 minutes. Your site is live at `https://<username>.github.io/<repo>/`.
8. Test: open the link on desktop and phone; check that CSS, images and links load (use relative paths, not `C:\...`).

## Common problems
- 404: file must be named `index.html` (lowercase) in the chosen folder.
- Missing CSS/images: check case-sensitive file names and paths.
- Changes not showing: hard refresh (Ctrl+Shift+R) and wait for the Actions run to finish.
