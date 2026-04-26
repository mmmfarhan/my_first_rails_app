import React from 'react'
import { useParams, Link } from 'react-router-dom'

function StickerPackPage({ stickerPacks }) {
  const { id } = useParams()
  const pack = stickerPacks.find(p => p.id === parseInt(id))

  if (!pack) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Pack Not Found</h2>
        <Link to="/" className="btn-primary inline-block">Back to Home</Link>
      </div>
    )
  }

  const handleExportToWhatsApp = () => {
    alert(`"${pack.name}" is ready to export to WhatsApp!\n\nIn a real app, this would generate a .wasticker file and open WhatsApp.`)
  }

  return (
    <div>
      <Link to="/" className="text-whatsapp hover:underline mb-4 inline-block">← Back to Home</Link>
      
      <div className="bg-white rounded-xl shadow-md p-8 mb-8">
        <div className="flex items-center mb-6">
          <div className="text-8xl mr-6">{pack.cover}</div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{pack.name}</h1>
            <p className="text-gray-600 mb-4">{pack.description}</p>
            <div className="flex space-x-4">
              <span className="bg-whatsapp-light text-white px-3 py-1 rounded-full text-sm">
                {pack.stickers.length} stickers
              </span>
              <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                Free
              </span>
            </div>
          </div>
        </div>

        <div className="flex space-x-4">
          <button 
            onClick={handleExportToWhatsApp}
            className="btn-primary flex items-center"
          >
            <span className="mr-2">📱</span> Add to WhatsApp
          </button>
          <button className="btn-secondary flex items-center">
            <span className="mr-2">📤</span> Share Pack
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Stickers in this Pack</h2>
        <div className="sticker-grid">
          {pack.stickers.map((sticker, index) => (
            <div 
              key={index}
              className="sticker-item bg-gray-50 rounded-lg p-6 text-center cursor-pointer hover:bg-whatsapp-light hover:text-white transition-colors"
            >
              <div className="text-5xl">{sticker}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-whatsapp-light bg-opacity-20 rounded-xl p-8 mt-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4">How to use these stickers:</h3>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Click "Add to WhatsApp" button above</li>
          <li>WhatsApp will open and ask you to confirm adding the pack</li>
          <li>Once added, you can use these stickers in any WhatsApp chat</li>
          <li>Tap the sticker icon in WhatsApp to access your new stickers</li>
        </ol>
      </div>
    </div>
  )
}

export default StickerPackPage
