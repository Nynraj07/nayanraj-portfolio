# Nayan Raj — Developer Portfolio

A responsive dark-themed developer portfolio built with HTML, CSS and vanilla JavaScript.

## 1. Run locally
1. Extract the ZIP file.
2. Open the `Nayan-Portfolio` folder in VS Code.
3. Open `index.html` in your browser, or use the VS Code **Live Server** extension.

No build tools or package installation are required.

## 2. Personalize before publishing
Search the project for these placeholders and replace them:
- `your.email@example.com` — your real email address.
- `https://github.com/` — your GitHub profile URL.
- `https://www.linkedin.com/` — your LinkedIn profile URL.
- `href="#"` on the project cards — add each project's GitHub repository URL.
- Add your actual internship dates, role and responsibilities.
- Add a PDF resume to `assets/` and link the Resume button if you want one.

Also review every skill indicator and project description. Keep only skills and experience you can confidently explain in an interview.

## 3. Publish with GitHub Pages
1. Sign in to GitHub and create a **new public repository** named `nayan-portfolio` (or another name you prefer).
2. Extract this project ZIP.
3. In the extracted project folder, open a terminal.
4. Run these commands (replace the URL with your own repository URL):

```bash
git init
git add .
git commit -m "Create my developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nayan-portfolio.git
git push -u origin main
```

5. On GitHub, open your repository.
6. Go to **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch **main** and folder **/(root)**, then click **Save**.
9. Wait for GitHub Pages to publish. Your website will be available at:

`https://YOUR-USERNAME.github.io/nayan-portfolio/`

If you name the repository `YOUR-USERNAME.github.io`, the URL will instead be `https://YOUR-USERNAME.github.io/`.

## 4. Updating the portfolio
After editing files, run:

```bash
git add .
git commit -m "Update portfolio"
git push
```

GitHub Pages will publish the updated site automatically.

## Notes
- The site is static: the contact button opens the visitor's email app using `mailto:`.
- The icon set and Google Fonts are loaded from CDNs, so those enhancements need an internet connection. The page layout and content still work without them.
- The skill bars are self-assessments, not verified test scores.
