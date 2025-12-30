# Git Troubleshooting in Cursor

## ✅ Current Git Status
- Git is installed: ✅ (version 2.50.1)
- Repository initialized: ✅
- User email configured: ✅ (depakarumugam@gmail.com)
- User name configured: ✅ (Deepak)
- Initial commits: ✅ (2 commits)

## 🔧 If Git UI is Not Showing in Cursor

### Step 1: Reload Cursor Window
1. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
2. Type "Reload Window"
3. Select "Developer: Reload Window"

### Step 2: Check Git is Enabled
1. Press `Cmd+,` (Mac) or `Ctrl+,` (Windows/Linux) to open Settings
2. Search for "git.enabled"
3. Make sure it's checked ✅

### Step 3: Open Source Control Panel
- Press `Cmd+Shift+G` (Mac) or `Ctrl+Shift+G` (Windows/Linux)
- Or click the Git icon in the left sidebar (looks like a branch symbol)

### Step 4: Verify Git Path
1. Open Settings (`Cmd+,`)
2. Search for "git.path"
3. Should be: `/usr/bin/git` (or your git installation path)
4. To find your git path, run: `which git` in terminal

## 🐛 Common Issues & Solutions

### Issue 1: "Git not found"
**Solution:**
```bash
# Check if git is installed
git --version

# If not installed, install via Homebrew (Mac):
brew install git

# Or download from: https://git-scm.com/downloads
```

### Issue 2: "No source control providers registered"
**Solution:**
1. Reload Cursor window (`Cmd+Shift+P` → "Reload Window")
2. Check if `.git` folder exists: `ls -la .git`
3. If missing, reinitialize: `git init`

### Issue 3: Git UI shows "No changes"
**Solution:**
- Make sure you've saved your files (`Cmd+S`)
- Check git status in terminal: `git status`
- Stage files manually: `git add .`

### Issue 4: Can't commit (missing user name/email)
**Solution:**
```bash
# Set globally (for all repos):
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Or set locally (for this repo only):
git config --local user.name "Your Name"
git config --local user.email "your.email@example.com"
```

### Issue 5: Git panel not visible
**Solution:**
1. View → Source Control (or `Cmd+Shift+G`)
2. View → Appearance → Show Activity Bar (make sure it's checked)
3. The Git icon should be in the Activity Bar on the left

## 🔍 Verify Git Configuration

Run these commands to verify everything is set up:

```bash
# Check git version
git --version

# Check repository status
git status

# Check git config
git config --list

# Check commits
git log --oneline

# Check remote (if connected)
git remote -v
```

## 📝 Manual Git Commands (if UI doesn't work)

You can always use the terminal:

```bash
# Check status
git status

# Stage all changes
git add .

# Commit
git commit -m "Your commit message"

# View history
git log --oneline

# Push to remote (after setting up remote)
git push origin main
```

## 🎯 Quick Fixes

### Restart Git in Cursor
1. `Cmd+Shift+P` → "Git: Refresh"
2. Or reload window: `Cmd+Shift+P` → "Reload Window"

### Reinitialize Git (if corrupted)
```bash
# Backup first!
cp -r .git .git.backup

# Remove and reinitialize
rm -rf .git
git init
git add .
git commit -m "Reinitialize repository"
```

## 📞 Still Not Working?

1. **Check Cursor Output Panel:**
   - View → Output
   - Select "Git" from dropdown
   - Look for error messages

2. **Check Cursor Developer Tools:**
   - Help → Toggle Developer Tools
   - Check Console for errors

3. **Verify Git Works in Terminal:**
   ```bash
   git status
   git log
   ```
   If these work, it's a Cursor-specific issue.

4. **Try Command Palette Git Commands:**
   - `Cmd+Shift+P`
   - Type "Git:" to see all available git commands
   - Try "Git: Stage All Changes"

## ✅ Expected Behavior

When Git is working properly in Cursor:
- ✅ Source Control icon shows number of changes
- ✅ Files show "U" (untracked), "M" (modified), or "A" (added) badges
- ✅ You can stage/unstage files by clicking the "+" icon
- ✅ Commit message box appears at top of Source Control panel
- ✅ Branch name shows in bottom status bar

## 🔗 Next Steps

Once Git is working:
1. Connect to remote repository (GitHub/GitLab/Bitbucket)
2. Push your code
3. Deploy to AWS Amplify

See `.git-setup.md` for detailed instructions.

