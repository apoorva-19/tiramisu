import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';
import RatingStars from './RatingStars';

const PARAMETERS = [
  { id: 'creaminess', label: 'Creaminess' },
  { id: 'coffeeSoak', label: 'Coffee Soak' },
  { id: 'cocoaQuality', label: 'Cocoa Quality' },
  { id: 'sweetness', label: 'Sweetness Balance' },
  { id: 'vibe', label: 'Overall Vibe' }
];

export default function EntryForm({ onSubmit, onClose }) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState('');
  const [ratings, setRatings] = useState({
    creaminess: 0,
    coffeeSoak: 0,
    cocoaQuality: 0,
    sweetness: 0,
    vibe: 0
  });
  const [images, setImages] = useState([]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 2) {
      alert('Maximum 2 images allowed');
      return;
    }

    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 800;
          let width = img.width;
          let height = img.height;

          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          setImages(prev => [...prev, dataUrl]);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(ratings).some(r => r === 0)) {
      alert('Please rate all parameters');
      return;
    }
    onSubmit({
      id: Date.now(),
      date,
      location,
      ratings,
      images
    });
  };

  return (
    <div className="fixed inset-0 bg-tiramisu-cocoa/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-tiramisu-cream w-full max-w-lg p-6 sm:p-8 rounded-sm shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-tiramisu-cocoa/50 hover:text-tiramisu-cocoa">
          <X size={24} />
        </button>
        
        <h2 className="text-2xl font-serif mb-8 text-center uppercase tracking-widest">New Passport Entry</h2>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="entry-date" className="text-xs uppercase tracking-widest text-tiramisu-coffee/70">Date</label>
              <input 
                id="entry-date"
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent border-b border-tiramisu-cocoa/30 py-2 focus:outline-none focus:border-tiramisu-cocoa transition-colors"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="entry-location" className="text-xs uppercase tracking-widest text-tiramisu-coffee/70">Location</label>
              <input 
                id="entry-location"
                type="text" 
                placeholder="Cafe name..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="bg-transparent border-b border-tiramisu-cocoa/30 py-2 focus:outline-none focus:border-tiramisu-cocoa transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs uppercase tracking-widest text-tiramisu-coffee/70 block mb-2">Ratings</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PARAMETERS.map(param => (
                <RatingStars 
                  key={param.id}
                  label={param.label}
                  rating={ratings[param.id]}
                  onRatingChange={(val) => setRatings(prev => ({ ...prev, [param.id]: val }))}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs uppercase tracking-widest text-tiramisu-coffee/70 block">Photos (Max 2)</label>
            <div className="flex gap-4">
              {images.map((img, idx) => (
                <div key={idx} className="relative w-24 h-24 group">
                  <img src={img} alt="Preview" className="w-full h-full object-cover rounded-sm" />
                  <button 
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute -top-2 -right-2 bg-tiramisu-cocoa text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              {images.length < 2 && (
                <label className="w-24 h-24 border-2 border-dashed border-tiramisu-cocoa/20 rounded-sm flex flex-col items-center justify-center cursor-pointer hover:border-tiramisu-cocoa/50 transition-colors">
                  <Upload size={20} className="text-tiramisu-cocoa/40" />
                  <span className="text-[10px] uppercase mt-2 text-tiramisu-cocoa/40">Upload</span>
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
              )}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-tiramisu-cocoa text-white uppercase tracking-[0.2em] text-sm hover:bg-tiramisu-coffee transition-colors duration-300"
          >
            Stamp Passport
          </button>
        </form>
      </div>
    </div>
  );
}
