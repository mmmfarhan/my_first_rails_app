import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const EMOJI_OPTIONS = [
  '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂',
  '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩',
  '😘', '😗', '☺️', '😚', '😙', '🥲', '😋', '😛',
  '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔',
  '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼',
  '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔',
  '🍕', '🍔', '🍟', '🌭', '🍿', '🧁', '🍦', '🍩',
  '🍪', '🎂', '🍰', '🧀', '🍎', '🍏', '🍐', '🍊',
  '⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱',
  '🎯', '🎳', '⛳', '⛸️', '🥅', '🎣', '🎽', '🎿',
  '❤️', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎',
  '💯', '✨', '🌟', '⭐', '💫', '🔥', '🌈', '☀️'
]

function CreateStickerPage({ onAddPack }) {
  const navigate = useNavigate()
  const [packName, setPackName] = useState('')
  const [packDescription, setPackDescription] = useState('')
  const [selectedStickers, setSelectedStickers] = useState([])
  const [coverSticker, setCoverSticker] = useState('')

  const handleSelectSticker = (emoji) => {
    if (!selectedStickers.includes(emoji) && selectedStickers.length < 30) {
      setSelectedStickers([...selectedStickers, emoji])
      if (!coverSticker) {
        setCoverSticker(emoji)
      }
    }
  }

  const handleRemoveSticker = (emoji) => {
    const newStickers = selectedStickers.filter(s => s !== emoji)
    setSelectedStickers(newStickers)
    if (coverSticker === emoji) {
      setCoverSticker(newStickers[0] || '')
    }
  }

  const handleCreatePack = () => {
    if (!packName.trim()) {
      alert('Please enter a pack name')
      return
    }
    if (selectedStickers.length < 3) {
      alert('Please select at least 3 stickers')
      return
    }

    const newPack = {
      name: packName.trim(),
      description: packDescription.trim() || 'Custom sticker pack',
      stickerCount: selectedStickers.length,
      cover: coverSticker,
      stickers: selectedStickers
    }

    onAddPack(newPack)
    alert(`Pack "${packName}" created successfully!`)
    navigate('/my-packs')
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Create Your Sticker Pack</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pack Details */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Pack Details</h2>
          
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Pack Name *</label>
            <input
              type="text"
              value={packName}
              onChange={(e) => setPackName(e.target.value)}
              placeholder="My Awesome Stickers"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-whatsapp"
              maxLength={50}
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Description</label>
            <textarea
              value={packDescription}
              onChange={(e) => setPackDescription(e.target.value)}
              placeholder="Describe your sticker pack..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-whatsapp"
              rows={3}
              maxLength={100}
            />
          </div>

          {selectedStickers.length > 0 && (
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Cover Sticker</label>
              <div className="flex items-center space-x-2">
                <span className="text-4xl">{coverSticker}</span>
                <span className="text-sm text-gray-500">Click a sticker in your selection to set as cover</span>
              </div>
            </div>
          )}

          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold text-gray-700">Selected Stickers</span>
              <span className={`text-sm ${selectedStickers.length >= 3 ? 'text-green-600' : 'text-red-500'}`}>
                {selectedStickers.length}/30 (min 3)
              </span>
            </div>
            
            {selectedStickers.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {selectedStickers.map((sticker, index) => (
                  <button
                    key={index}
                    onClick={() => handleRemoveSticker(sticker)}
                    className={`text-3xl p-2 rounded-lg hover:bg-red-100 transition-colors ${
                      sticker === coverSticker ? 'ring-2 ring-whatsapp' : ''
                    }`}
                    title="Click to remove"
                  >
                    {sticker}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No stickers selected yet</p>
            )}
          </div>

          <button
            onClick={handleCreatePack}
            disabled={!packName.trim() || selectedStickers.length < 3}
            className={`w-full mt-6 py-3 rounded-lg font-bold text-white transition-colors ${
              !packName.trim() || selectedStickers.length < 3
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-whatsapp hover:bg-whatsapp-dark'
            }`}
          >
            Create Sticker Pack
          </button>
        </div>

        {/* Emoji Selection */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Choose Stickers</h2>
          <p className="text-gray-600 mb-4 text-sm">Click emojis to add them to your pack. Select 3-30 stickers.</p>
          
          <div className="grid grid-cols-8 gap-2 max-h-96 overflow-y-auto">
            {EMOJI_OPTIONS.map((emoji, index) => (
              <button
                key={index}
                onClick={() => handleSelectSticker(emoji)}
                disabled={selectedStickers.includes(emoji)}
                className={`text-2xl p-2 rounded-lg transition-colors ${
                  selectedStickers.includes(emoji)
                    ? 'bg-whatsapp-light text-white cursor-default'
                    : 'hover:bg-gray-100'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>

          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">💡 Tips:</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Choose a theme for your pack (emojis, animals, food, etc.)</li>
              <li>• Pick expressive stickers that convey emotions</li>
              <li>• You can create multiple packs with different themes</li>
              <li>• Click selected stickers to remove them</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateStickerPage
