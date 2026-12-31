# Publish TROUT Outreach on GitHub Pages

## 1. Extract and open the project

1. Download `trout-outreach.zip`.
2. In Windows File Explorer, right-click the ZIP and select **Extract All**.
3. Place the extracted **trout-outreach** folder on your Desktop. It should directly contain `index.html`, `css`, `js`, and `assets`.
4. Open PowerShell and run:

```powershell
cd "$HOME\Desktop\trout-outreach"
Get-ChildItem -Force
code .
```

If your Desktop is synced to OneDrive, use its actual location instead (for example `cd "$HOME\OneDrive\Desktop\trout-outreach"`). If the `code` command is unavailable, open VS Code and select File > Open Folder.

## 2. Preview locally

In Visual Studio Code, select **Terminal > New Terminal** and make sure it is PowerShell. If you have Python:

```powershell
py -m http.server 8000
```

Open http://localhost:8000/ and test navigation, the PDF download, and the mobile layout. Press Ctrl+C in that terminal to stop the server. You can also open `index.html` directly, or use the Live Server VS Code extension.

## 3. Create an empty public GitHub repository

Visit https://github.com/new while signed in as **Blmass240**.

- Owner: Blmass240
- Repository name: trout-outreach
- Description: Responsive Christian community outreach website for TROUT Outreach
- Visibility: Public
- Leave the GitHub README, .gitignore and license initialization options unchecked (the files are already included locally).
- Click Create repository.

Before making the repository public, confirm ministry permission and review all source/asset content. Do not upload passwords, private records or secret tokens.

## 4. Upload the local source

Run these commands from the project folder in your VS Code PowerShell terminal, one at a time.

```powershell
git --version
git init
git add .
git status
git commit -m "Initial TROUT Outreach website"
git branch -M main
git remote add origin https://github.com/Blmass240/trout-outreach.git
git push -u origin main
```

If Git requests an identity, configure your own name and the email associated with GitHub (or your GitHub-provided private noreply email), then retry the commit:

```powershell
git config user.name "Brian Mass"
git config user.email "YOUR_GITHUB_EMAIL"
```

Sign in through Git Credential Manager if prompted. Do not put a password or access token into the repository. If a remote already exists, run `git remote -v` to check it before changing anything. If it points to a different repository, verify your folder first. For an empty repository that needs only the intended URL corrected, use `git remote set-url origin https://github.com/Blmass240/trout-outreach.git`. Do not force-push.

## 5. Enable GitHub Pages

1. Visit https://github.com/Blmass240/trout-outreach.
2. Select **Settings > Pages**.
3. Under Build and deployment, set Source to **Deploy from a branch**.
4. Choose **main** and **/(root)**.
5. Click **Save**.
6. Check the Actions tab or Pages settings for deployment status. When complete, open:

   https://blmass240.github.io/trout-outreach/

Leave **Custom domain** empty; the github.io URL is already provided without buying a domain.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 6. Publish future updates

After making changes and testing in VS Code:

```powershell
git status
git add .
git commit -m "Update TROUT Outreach content"
git push
```

GitHub Pages redeploys the published branch. Keep the website information current.

## Troubleshooting

- **404:** Verify index.html is at repository root, main exists, Pages is set to main and /(root), and deployment succeeded. Use the Actions tab for logs.
- **Image/PDF not loading:** Check file case and relative asset paths, and ensure the assets were pushed.
- **Git push rejected:** If the remote was initialized with files, do not force-push. Review `git status`, remote URL and remote history; reconcile changes safely before retrying.
- **PowerShell is in wrong folder:** Run `Get-Location` and `Get-ChildItem -Force`; move into the directory that directly contains index.html.
- **Site works locally but not online:** Check the GitHub Pages URL includes /trout-outreach/ and inspect the browser console/network panel.

## Public release checklist

- Ministry approval obtained; original flyer details re-confirmed.
- Permission obtained to publish ministry assets and contact information.
- No unverified donation URL or tax-exempt claim.
- Preview mobile and desktop; verify contact links and PDF.
- Confirm the recurring schedule with the organization; the website does not monitor cancellations.
