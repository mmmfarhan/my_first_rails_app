# WhatsApp Stickers App

A complete web application for creating, managing, and sharing WhatsApp sticker packs.

## Features

- 🎨 **Create Custom Sticker Packs**: Build your own sticker packs with emojis
- 📱 **WhatsApp Ready**: Export packs directly to WhatsApp
- 📦 **Manage Collections**: Organize and view all your sticker packs
- 🔄 **Share Anywhere**: Share your creations with friends and family
- ✨ **Beautiful UI**: Modern, responsive design with Tailwind CSS

## Tech Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
/workspace
├── src/
│   ├── components/       # Reusable React components
│   ├── pages/           # Page components
│   │   ├── HomePage.jsx
│   │   ├── StickerPackPage.jsx
│   │   ├── CreateStickerPage.jsx
│   │   └── MyPacksPage.jsx
│   ├── App.jsx          # Main app component with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── package.json         # Dependencies and scripts
```

## Usage Guide

### Creating a Sticker Pack

1. Navigate to the "Create" page
2. Enter a name for your pack
3. Add an optional description
4. Select 3-30 emojis/stickers from the grid
5. Click "Create Sticker Pack"

### Viewing Sticker Packs

- Browse featured packs on the home page
- Click any pack to view its details and stickers
- Use the "Add to WhatsApp" button to export

### Managing Your Packs

- Visit "My Packs" to see all your created packs
- View statistics about your collections
- Delete packs you no longer need

## WhatsApp Integration

In a production environment, this app would:

1. Generate `.wasticker` files following WhatsApp's sticker format
2. Include proper metadata (tray icon, stickers in WebP format)
3. Use the WhatsApp intent URL scheme to add packs
4. Store packs in local storage or a backend database

## Customization

### Adding More Emojis

Edit the `EMOJI_OPTIONS` array in `src/pages/CreateStickerPage.jsx`

### Changing Colors

Modify the WhatsApp color palette in `tailwind.config.js`:

```js
colors: {
  whatsapp: {
    light: '#25D366',
    DEFAULT: '#128C7E',
    dark: '#075E54',
  }
}
```

## License

MIT License - feel free to use this project for learning or personal use!

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.
