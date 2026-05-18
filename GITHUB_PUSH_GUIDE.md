# Steps to Push TRIO-Fashion to GitHub

## 1. Create a New Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Enter repository name: `trio-fashion`
3. Add description: "Premium streetwear brand showcase with admin dashboard"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we have these)
6. Click **Create repository**

## 2. Set Up Git & Push (Run in PowerShell)

After creating the repo, GitHub will show you commands. Run these in PowerShell in the project directory:

```powershell
cd C:\Users\lenovo\Desktop\Claude\trio-fashion

# Configure git if this is your first time
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: TRIO-Fashion streetwear showcase with admin dashboard"

# Add remote (replace YOUR_USERNAME/trio-fashion with your actual repo)
git remote add origin https://github.com/YOUR_USERNAME/trio-fashion.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## 3. Alternative: Using GitHub CLI

If you have GitHub CLI installed:

```powershell
cd C:\Users\lenovo\Desktop\Claude\trio-fashion

# Create and push in one command
gh repo create trio-fashion --public --source=. --remote=origin --push
```

## 4. Copy Your Repo URL

After pushing, your repo will be at:
```
https://github.com/YOUR_USERNAME/trio-fashion
```

## What Gets Pushed

✅ **Included:**
- All source code (Next.js, React components)
- Configuration files (tsconfig, tailwind config)
- Package files (package.json)
- README & documentation
- .gitignore

❌ **Excluded:**
- `node_modules/` (install with `npm install`)
- `.next/` (build files)
- `data/site-data.json` (generated at runtime)
- `.env.local` (contains secrets)

## After Pushing

1. **Clone on another machine:**
   ```powershell
   git clone https://github.com/YOUR_USERNAME/trio-fashion.git
   cd trio-fashion
   npm install
   npm run dev
   ```

2. **Deploy to Vercel:**
   - Connect your GitHub repo to Vercel
   - Set `ADMIN_PASSWORD` environment variable
   - Deploy with one click

3. **Keep it updated:**
   ```powershell
   git add .
   git commit -m "Your changes here"
   git push
   ```

## Need Help?

- If git command fails, install Git from https://git-scm.com/download/win
- Make sure PowerShell is running in the project directory
- If you get authentication issues, use GitHub CLI or generate a Personal Access Token

---

Good luck! 🚀
