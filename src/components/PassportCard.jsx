import React from 'react';
import { format } from 'date-fns';
import { MapPin, Calendar } from 'lucide-react';
import RatingStars from './RatingStars';

const PARAMETERS = [
  { id: 'creaminess', label: 'Creaminess' },
  { id: 'coffeeSoak', label: 'Coffee Soak' },
  { id: 'cocoaQuality', label: 'Cocoa' },
  { id: 'sweetness', label: 'Balance' },
  { id: 'vibe', label: 'Vibe' }
];

export default function PassportCard({ entry }) {
  return (
    <div className="bg-tiramisu-mascarpone border border-tiramisu-cocoa/10 p-6 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-2">
        {entry.images.map((img, idx) => (
          <img 
            key={idx} 
            src={img} 
            alt={`Tiramisu at ${entry.location}`} 
            className={`w-full aspect-square object-cover rounded-sm ${entry.images.length === 1 ? 'col-span-2 aspect-[16/9]' : ''}`}
          />
        ))}
        {entry.images.length === 0 && (
          <div className="col-span-2 aspect-[16/9] bg-tiramisu-cocoa/5 flex items-center justify-center text-tiramisu-cocoa/20 italic text-sm">
            No photos captured
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-tiramisu-cocoa/80">
            <MapPin size={14} />
            <h3 className="text-lg font-medium leading-none">{entry.location}</h3>
          </div>
          <div className="flex items-center gap-2 text-tiramisu-cocoa/40">
            <Calendar size={12} />
            <span className="text-xs uppercase tracking-tighter">
              {format(new Date(entry.date), 'MMMM do, yyyy')}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-tiramisu-cocoa/10 grid grid-cols-2 gap-y-4 gap-x-2">
          {PARAMETERS.map(param => (
            <RatingStars 
              key={param.id}
              label={param.label}
              rating={entry.ratings[param.id]}
              readOnly
            />
          ))}
        </div>
      </div>
    </div>
  );
}
