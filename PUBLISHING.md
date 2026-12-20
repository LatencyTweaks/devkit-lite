# Publish DevKit Lite on GitHub

You need a free GitHub account. These steps describe the standard repository and Pages workflow; menu names may change.

## Option A: Upload using your browser

1. Extract the archive to a folder on your computer.
2. Sign in to https://github.com and create a **new public repository** named `devkit-lite`.
3. Do not initialise it with a generated README or licence: the project already contains both.
4. Open the empty repository's upload-file option. Add the contents of the extracted `devkit-lite` folder, not the folder itself. The root should contain `index.html`, `README.md`, `src/` and the other project files.
5. Commit the files with a message such as `Initial release of DevKit Lite`.
6. Ensure the hidden `.github/workflows/ci.yml` and `.gitignore` are included. If the browser upload omits hidden files, use the Git option below.

## Option B: Publish using Git

Create the same empty public repository at GitHub, open a terminal in the extracted `devkit-lite` folder, then run:

```sh
git init
git add .
git commit -m "Initial release of DevKit Lite"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/devkit-lite.git
git push -u origin main
```

Replace YOUR-USERNAME with your own GitHub username. GitHub may prompt you to authenticate. Do not add passwords or access tokens to project files.

## Enable the live demo

In the repository, open Settings > Pages. Choose deployment from a branch, select `main` and the root folder, then save. Check the deployment status and the published URL shown on that page.

If your username is YOUR-USERNAME, the expected project URL is:

`https://YOUR-USERNAME.github.io/devkit-lite/`

Open it and try all six utilities. Check the Actions tab for the automated test results. Update the README with the real live link once it works.

## Grow the project honestly

- Use it yourself and fix real usability problems.
- Invite feedback and make genuine improvements.
- Publish release notes when you add features.
- Keep documentation current and welcome legitimate contributions.
- Only report real, verifiable metrics when applying to any open-source programme.

Publishing a new project does not guarantee eligibility for sponsorship or free software subscriptions.
