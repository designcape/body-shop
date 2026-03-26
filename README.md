# Body Shop - Framer GitHub Sync

A portfolio website inspired by body-shop.co, built for Framer with GitHub sync.

## Setup

### 1. Create GitHub Repo

1. Go to [github.com](https://github.com) and create a new repository
2. Name it `body-shop` (or any name you prefer)
3. Make it public or private

### 2. Push This Code

```bash
# Clone your new repo
git clone https://github.com/YOUR_USERNAME/body-shop.git
cd body-shop

# Copy these files into the repo
# Then push:
git add .
git commit -m "Initial commit"
git push origin main
```

### 3. Connect to Framer

1. Open [Framer](https://framer.com)
2. Create a new site
3. Go to **Settings** → **GitHub**
4. Connect your GitHub account
5. Select this repository
6. Choose **"Import from GitHub"**

### 4. Add Component to Canvas

1. In Framer, switch to **Canvas/Design** view
2. Press `Cmd/Ctrl + E` or click the **+** button
3. Search for **"BodyShop"**
4. Click to add it to the canvas
5. In the right panel, set:
   - **Width:** `100%`
   - **Height:** `100%`
   - **Position:** `Fixed`
   - **Top:** `0`
   - **Left:** `0`

### 5. Add Images

Option A: Use Cloudinary (recommended)
1. Go to [cloudinary.com](https://cloudinary.com) - free tier
2. Upload your images
3. Copy the URLs
4. Paste them in `data/projects.ts`

Option B: Use Framer Assets
1. In Framer, go to **Assets** panel
2. Upload images
3. Copy the CDN URLs
4. Paste them in `data/projects.ts`

## Project Structure

```
body-shop/
├── components/
│   ├── BodyShop.tsx          # Main component
│   ├── Navigation.tsx        # Fixed navigation
│   ├── GridView.tsx          # Grid modal
│   └── FilterModal.tsx       # Filter modal
├── data/
│   └── projects.ts           # Project data
├── hooks/
│   └── useScrollPosition.ts  # Scroll tracking hook
├── styles/
│   └── globals.css           # Global styles
├── public/
│   └── images/               # Image assets
├── pages/
│   └── index.tsx             # Entry point
└── README.md                 # This file
```

## Editing

### Code Changes
1. Edit files in your code editor
2. Push to GitHub
3. Framer auto-syncs (refresh if needed)

### Visual Changes
1. In Framer Canvas view
2. Position and style components
3. Add Framer effects (scroll, hover, etc.)

## Features

- ✅ Fullscreen project sections
- ✅ Smooth scroll navigation
- ✅ Project name updates on scroll
- ✅ Grid view with all projects
- ✅ Filter modal
- ✅ Responsive design
- ✅ Mobile-friendly

## Troubleshooting

**Component not showing in Framer?**
- Make sure it has `export default`
- Check for syntax errors
- Save the file in your editor

**Images not loading?**
- Use absolute URLs (https://...)
- Check CORS settings on your image host
- Try Cloudinary for reliable hosting

**Changes not syncing?**
- Check GitHub connection in Framer settings
- Make sure you're pushing to the correct branch
- Refresh Framer after pushing

## License

MIT
