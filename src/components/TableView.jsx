import React from 'react';
import { format } from 'date-fns';
import { Star } from 'lucide-react';

export default function TableView({ entries, onEntryClick }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-tiramisu-cocoa/10">
            <th className="py-4 px-1 sm:px-2 text-xs uppercase tracking-widest text-tiramisu-coffee/50 font-medium">Date</th>
            <th className="py-4 px-1 sm:px-2 text-xs uppercase tracking-widest text-tiramisu-coffee/50 font-medium">Restaurant</th>
            <th className="py-4 px-1 sm:px-2 text-xs uppercase tracking-widest text-tiramisu-coffee/50 font-medium">Rating</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-tiramisu-cocoa/5">
          {entries.map((entry) => (
            <tr key={entry.id} className="group hover:bg-tiramisu-mascarpone/50 transition-colors">
              <td className="py-4 px-1 sm:px-2 text-sm text-tiramisu-cocoa/60 font-light">
                {format(new Date(entry.date), 'MMM d, yyyy')}
              </td>
              <td className="py-4 px-1 sm:px-2">
                <button
                  onClick={() => onEntryClick(entry)}
                  className="text-tiramisu-cocoa font-serif text-lg hover:text-tiramisu-coffee transition-colors underline decoration-tiramisu-cocoa/10 underline-offset-4 decoration-1 group-hover:decoration-tiramisu-cocoa/30 text-left"
                >
                  {entry.location}
                </button>
              </td>
              <td className="py-4 px-1 sm:px-2">
                <div className="flex items-center gap-1">
                  <Star size={14} className="fill-tiramisu-coffee text-tiramisu-coffee" />
                  <span className="text-sm font-medium">{entry.ratings.vibe}/5</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
