# Fix Dependencies Issue

## Problem
React files are missing/corrupted in node_modules

## Solution
Run these commands in order:

### Step 1: Stop the dev server
Press `Ctrl+C` in your terminal

### Step 2: Clean everything
```bash
# Delete node_modules folder
rd /s /q node_modules

# Delete package-lock.json
del package-lock.json
```

### Step 3: Reinstall all dependencies
```bash
npm install --legacy-peer-deps
```

### Step 4: Start dev server
```bash
npm run dev
```

## Alternative (If above doesn't work)
```bash
# Stop server (Ctrl+C)
rd /s /q node_modules
rd /s /q node_modules\.vite
del package-lock.json
npm cache clean --force
npm install --legacy-peer-deps
npm run dev
```

This will:
1. Remove all corrupted packages
2. Clean the cache
3. Reinstall everything fresh
4. Start the server

Your website should load properly after this!
