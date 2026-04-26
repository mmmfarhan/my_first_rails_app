import React from 'react'
import { Link } from 'react-router-dom'

function HomePage({ stickerPacks }) {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-whatsapp to-whatsapp-light rounded-2xl p-8 mb-8 text-white">
        <h1 className="text-4xl font-bold mb-4">Create & Share WhatsApp Stickers</h1>
        <p className="text-xl mb-6">Design custom sticker packs and share them with your friends on WhatsApp!</p>
        <Link to="/create" className="bg-white text-whatsapp-dark font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors inline-block">
          Create Your Pack
        </Link>
      </div>

      {/* Featured Packs */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Sticker Packs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stickerPacks.map((pack) => (
            <Link 
              key={pack.id} 
              to={`/pack/${pack.id}`}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="text-6xl mb-4 text-center">{pack.cover}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{pack.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{pack.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-xs bg-whatsapp-light text-white px-2 py-1 rounded-full">
                  {pack.stickerCount} stickers
                </span>
                <span className="text-whatsapp font-semibold text-sm">View →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Why Use Sticker Studio?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="font-bold text-lg mb-2">Easy Creation</h3>
            <p className="text-gray-600">Create custom stickers in minutes with our intuitive tools</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-4">📱</div>
            <h3 className="font-bold text-lg mb-2">WhatsApp Ready</h3>
            <p className="text-gray-600">Export directly to WhatsApp with one click</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-4">🔄</div>
            <h3 className="font-bold text-lg mb-2">Share Anywhere</h3>
            <p className="text-gray-600">Share your packs with friends and family</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
