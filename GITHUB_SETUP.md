# Publish ResumeForge to GitHub (Baba Swift — @babaswift2005)

This publishes the project as **your** repo (you are the owner) and makes it **public** so anyone can use it.

---

## 1) Set Git author (one-time)

So commits show **Baba Swift**:

```powershell
git config --global user.name "Baba Swift"
git config --global user.email "babaswift2005@users.noreply.github.com"
```

(You can use your real GitHub email instead if you want.)

---

## 2) Create the repo on GitHub

1. Log in to GitHub as **babaswift2005**
2. Click **+** → **New repository**
3. Set:
   - **Repository name:** `resumeforge`
   - **Public**
   - Do **not** add README/.gitignore/license (they’re already in this project)
4. Click **Create repository**

---

## 3) Push from your PC

```powershell
cd C:\Users\Administrator\Downloads\DEV\resumeforge
git init
git add .
git commit -m "Initial commit: ResumeForge — resume builder with live preview"
git branch -M main
git remote add origin https://github.com/babaswift2005/resumeforge.git
git push -u origin main
```

When Git asks for credentials:

- **Username:** `babaswift2005`
- **Password:** use a **Personal Access Token** (not your GitHub password)
  - GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)** → **Generate**
  - Enable **repo**

---

## 4) Enable GitHub Pages (live website)

After your first push, turn on the live site:

1. Open your repo: **https://github.com/babaswift2005/resumeforge**
2. Go to **Settings** → **Pages** (left sidebar).
3. Under **Build and deployment**:
   - **Source:** choose **GitHub Actions**.
4. Save. Nothing else to configure — the workflow is already in the repo.

On every push to `main`, the workflow will build the app and deploy it. In a minute or two your site will be at:

**https://babaswift2005.github.io/resumeforge/**

You can add this link to your GitHub profile, README, or resume.

