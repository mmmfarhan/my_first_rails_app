import React from 'react'
import { Link } from 'react-router-dom'

function MyPacksPage({ stickerPacks }) {
  const handleDeletePack = (packId, packName) => {
    if (confirm(`Are you sure you want to delete "${packName}"?`)) {
      alert('In a real app, this would delete the pack from storage.')
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Sticker Packs</h1>

      {stickerPacks.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Sticker Packs Yet</h2>
          <p className="text-gray-600 mb-6">Create your first sticker pack to get started!</p>
          <Link to="/create" className="btn-primary inline-block">
            Create Your First Pack
          </Link>
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-whatsapp mb-2">{stickerPacks.length}</div>
              <div className="text-gray-600">Total Packs</div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-whatsapp-light mb-2">
                {stickerPacks.reduce((sum, pack) => sum + pack.stickers.length, 0)}
              </div>
              <div className="text-gray-600">Total Stickers</div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-whatsapp-dark mb-2">
                {Math.round(stickerPacks.reduce((sum, pack) => sum + pack.stickers.length, 0) / stickerPacks.length)}
              </div>
              <div className="text-gray-600">Avg per Pack</div>
            </div>
          </div>

          {/* Packs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stickerPacks.map((pack) => (
              <div 
                key={pack.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="bg-gradient-to-r from-whatsapp to-whatsapp-light p-6 text-center">
                  <div className="text-7xl mb-2">{pack.cover}</div>
                  <h3 className="text-xl font-bold text-white">{pack.name}</h3>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{pack.description}</p>
                  
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                      {pack.stickers.length} stickers
                    </span>
                    <span className="text-xs text-gray-500">
                      ID: {pack.id}
                    </span>
                  </div>

                  {/* Preview of first few stickers */}
                  <div className="flex space-x-2 mb-4 overflow-hidden">
                    {pack.stickers.slice(0, 5).map((sticker, index) => (
                      <span key={index} className="text-2xl">{sticker}</span>
                    ))}
                    {pack.stickers.length > 5 && (
                      <span className="text-sm text-gray-500 self-center">+{pack.stickers.length - 5} more</span>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <Link 
                      to={`/pack/${pack.id}`}
                      className="flex-1 btn-primary text-center py-2"
                    >
                      View
                    </Link>
                    <button 
                      onClick={() => handleDeletePack(pack.id, pack.name)}
                      className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Create New Pack CTA */}
          <div className="mt-8 bg-gradient-to-r from-whatsapp-light to-whatsapp rounded-xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Want More Stickers?</h2>
            <p className="mb-6">Create a new sticker pack with your favorite emojis!</p>
            <Link to="/create" className="bg-white text-whatsapp-dark font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-block">
              Create New Pack
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

export default MyPacksPage
