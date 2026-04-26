import React, { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import HomePage from './pages/HomePage'
import StickerPackPage from './pages/StickerPackPage'
import CreateStickerPage from './pages/CreateStickerPage'
import MyPacksPage from './pages/MyPacksPage'

function App() {
  const [stickerPacks, setStickerPacks] = useState([
    {
      id: 1,
      name: 'Emoji Classics',
      description: 'Classic emoji stickers for everyday use',
      stickerCount: 24,
      cover: '😊',
      stickers: ['😊', '😂', '😍', '🤔', '👍', '❤️', '🎉', '🔥']
    },
    {
      id: 2,
      name: 'Animals',
      description: 'Cute animal stickers',
      stickerCount: 18,
      cover: '🐶',
      stickers: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼']
    },
    {
      id: 3,
      name: 'Food & Drinks',
      description: 'Delicious food stickers',
      stickerCount: 20,
      cover: '🍕',
      stickers: ['🍕', '🍔', '🍟', '🌭', '🍿', '🧁', '🍦', '🍩']
    },
    {
      id: 4,
      name: 'Sports',
      description: 'Sports and activities',
      stickerCount: 16,
      cover: '⚽',
      stickers: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱']
    }
  ])

  const addStickerPack = (newPack) => {
    setStickerPacks([...stickerPacks, { ...newPack, id: Date.now() }])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-whatsapp-dark text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🎨</span>
              <span className="font-bold text-xl">Sticker Studio</span>
            </div>
            <div className="flex space-x-4">
              <Link to="/" className="hover:bg-whatsapp px-3 py-2 rounded-md transition-colors">Home</Link>
              <Link to="/my-packs" className="hover:bg-whatsapp px-3 py-2 rounded-md transition-colors">My Packs</Link>
              <Link to="/create" className="hover:bg-whatsapp px-3 py-2 rounded-md transition-colors">Create</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<HomePage stickerPacks={stickerPacks} />} />
          <Route path="/pack/:id" element={<StickerPackPage stickerPacks={stickerPacks} />} />
          <Route path="/create" element={<CreateStickerPage onAddPack={addStickerPack} />} />
          <Route path="/my-packs" element={<MyPacksPage stickerPacks={stickerPacks} />} />
        </Routes>
      </main>

      <footer className="bg-gray-800 text-white mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2024 WhatsApp Stickers App. Made with ❤️</p>
        </div>
      </footer>
    </div>
  )
}

export default App
