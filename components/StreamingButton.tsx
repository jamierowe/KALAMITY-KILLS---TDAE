
import React from 'react';
import { ExternalLink } from 'lucide-react';

interface StreamingButtonProps {
  name: string;
  icon: React.ReactNode;
  url: string;
  colorClass: string;
}

export const StreamingButton: React.FC<StreamingButtonProps> = ({ name, icon, url, colorClass }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-between w-full px-6 py-4 mb-3 transition-all duration-300 bg-zinc-900/80 border border-zinc-800 rounded-lg group ${colorClass} hover:text-white hover:border-transparent backdrop-blur-sm`}
    >
      <div className="flex items-center gap-4">
        <span className="text-zinc-400 group-hover:text-white transition-colors">
          {icon}
        </span>
        <span className="font-semibold text-sm uppercase tracking-wider">{name}</span>
      </div>
      <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-white/50 transition-colors" />
    </a>
  );
};
