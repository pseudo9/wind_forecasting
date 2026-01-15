# Netlify Deployment Troubleshooting Guide

## Issue: Blank Site After Manual Deployment

### Problem
When manually pushing changes to Netlify (without linking to a Git repository), the site appeared completely blank.

### Root Cause
The website files (`index.html`, `script.js`, `styles.css`) were completely empty (0 bytes). When files are empty:
- No HTML content renders
- No CSS loads for styling
- No JavaScript initializes
- Chart.js library has no canvas elements to draw on

### How This Happened
Files can become empty due to:
1. **Accidental overwriting**: Using `>` instead of `>>` in shell redirection
2. **Git restore errors**: Attempting to restore non-existent file versions
3. **Manual file editing**: Accidentally clearing file content in an editor
4. **Copy/paste errors**: Overwriting files with empty clipboard content

---

## Solution Steps Used

### 1. Diagnose the Issue
```bash
# Check file sizes - 0 bytes indicates empty files
ls -lh index.html script.js styles.css

# Verify file contents are empty
cat index.html  # Shows nothing
```

### 2. Find Original Files in Git History
```bash
# List all commits to find where files existed
git log --oneline

# List branches to find alternative version
git branch -a

# Search for commits with website files
git log --all --oneline -- index.html
```

### 3. Restore Files from Correct Git Commit/Branch

**Option A: Restore from specific commit**
```bash
# Get file from specific commit
git show <commit-hash>:index.html > index.html
git show <commit-hash>:script.js > script.js
git show <commit-hash>:styles.css > styles.css
```

**Option B: Restore from branch**
```bash
# Get file from different branch
git show <branch-name>:index.html > index.html
git show <branch-name>:script.js > script.js
git show <branch-name>:styles.css > styles.css
```

**Option C: Checkout entire branch**
```bash
# Checkout specific branch (replaces all files)
git checkout <branch-name>

# Or merge branch with current
git merge <branch-name>
```

### 4. Verify Restored Files
```bash
# Check file sizes (should be > 0 bytes)
ls -lh *.html *.css *.js

# Verify content loads properly
head -20 index.html
```

### 5. Deploy to Netlify
```bash
# If using Netlify CLI
netlify deploy --prod --dir=.

# Or drag-and-drop updated folder to Netlify dashboard
# Or upload via FTP/SFTP manually
```

---

## Prevention Strategies

### 1. Link Netlify to Git Repository (Recommended)
**Best approach** - Eliminates manual deployment entirely:

1. Go to Netlify dashboard
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub/GitLab/Bitbucket
4. Select your repository
5. Configure build settings:
   - **Base directory**: `/` or leave empty
   - **Publish directory**: `/` (since files are in root)
   - **Build command**: (leave empty for static site)

6. Deploy automatically on every commit!

**Benefits**:
- Automatic deployments on push
- Version history tied to Git
- Rollback to any previous deployment with one click
- Never deal with manual file uploads again

### 2. Git Best Practices
```bash
# Always check what will be committed
git status
git diff

# Use meaningful commit messages
git commit -m "Fix: Restore empty website files from feature/deploy-website"

# Never commit empty files
# Use pre-commit hooks to catch this
```

### 3. Backup Before Changes
```bash
# Create backup of working files
cp index.html index.html.backup
cp styles.css styles.css.backup
cp script.js script.js.backup
```

---

## Quick Fix Commands (Copy & Paste)

```bash
# Restore from feature/deploy-website branch
cd /path/to/dswp-energy
git show feature/deploy-website:index.html > index.html
git show feature/deploy-website:script.js > script.js
git show feature/deploy-website:styles.css > styles.css

# Verify files are restored
ls -lh *.html *.css *.js

# Deploy to Netlify
netlify deploy --prod --dir=. --message="Your commit message"
```

---

## Adding New Features to Website

### Example: Adding XGBoost Notebook Section (January 2026)

**Steps taken:**

1. **Downloaded XGBoost notebook**
   ```bash
   curl -L -o Notebooks/XGBoost.ipynb "https://code.ovgu.de/uvam02in/dswp-energy/-/raw/main/Notebooks/XGBoost.ipynb"
   ```

2. **Updated index.html** (no functionality broken)
   - Added XGBoost navigation link
   - Added Step 6 to pipeline diagram
   - Added complete XGBoost section with:
     - Notebook objective
     - Why XGBoost explanation (4 reasons)
     - Hyperparameters
     - Results by TSO zone
     - Model comparison (XGBoost vs Random Forest)
   - Added TenneT results to LSTM section
   - Added XGBoost results comparison table

3. **Updated script.js** (no functionality broken)
   - Added `xgbChart` function
   - Created comparison chart: XGBoost vs LSTM RMSE by TSO zone
   - Used existing chart color scheme for consistency

4. **Deployed successfully**
   ```bash
   netlify deploy --prod --dir=. --message="Add XGBoost notebook results and TenneT LSTM results"
   ```

**Key Principle:** Always add new content without modifying existing functionality. Only extend the HTML/JS, never replace working sections.

---

## Common Netlify Deployment Issues

### Issue 1: Wrong Publish Directory
**Problem**: Netlify builds but shows 404 error

**Solution**:
- In Netlify dashboard → Site settings → Build & deploy
- Check **Publish directory** setting
- If files are in root, set to `/`
- If files are in `dist/` or `build/`, set accordingly

### Issue 2: Case-Sensitive File Names
**Problem**: Files load on local but not on Netlify

**Solution**:
- Linux/Netlify is case-sensitive
- `index.html` ≠ `Index.html` ≠ `INDEX.HTML`
- Ensure file references match exactly

### Issue 3: Chart.js Not Loading
**Problem**: Charts don't render

**Solution**:
- Verify Chart.js CDN is in HTML:
  ```html
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  ```
- Check console for JavaScript errors
- Ensure canvas elements have unique IDs
- Verify script.js loads after Chart.js

### Issue 4: CSS Not Applied
**Problem**: Site looks unstyled

**Solution**:
- Check CSS file path: `<link rel="stylesheet" href="styles.css">`
- Verify CSS file is not empty
- Check for syntax errors in CSS
- Clear browser cache

---

## Project-Specific Information

### This Project's Structure
```
dswp-energy/
├── index.html          # Main HTML (62KB)
├── styles.css          # Styling (62KB)
├── script.js           # JavaScript with charts (26KB)
├── dataset/            # Data files (not deployed)
├── Notebooks/          # Jupyter notebooks (not deployed)
└── .netlify/          # Netlify configuration
```

### Charts in This Project
1. **tsoChart** - TSO Zone distribution (bar chart)
2. **featureChart** - Feature importance (horizontal bar)
3. **errorChart** - Error rate by zone (bar chart)
4. **r2Chart** - R² scores by zone (bar chart)
5. **growthChart** - Wind energy growth (line chart)
6. **xgbChart** - XGBoost vs LSTM RMSE comparison (grouped bar chart)

All charts use Chart.js 4.x with custom colors and animations.

---

## Resources

- Netlify Docs: https://docs.netlify.com
- Git Restore: `git restore --source=<commit> -- <file>`
- Netlify CLI: `netlify deploy --help`

---

**Last Updated**: January 11, 2026
**Issue Resolved**: Empty website files restored and deployed successfully
