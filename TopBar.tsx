import React from 'react';
import Logo from './Logo';

export default function TopBar() {
  return (
    <header className="w-full py-6 px-12 flex items-center justify-between z-30 absolute top-0 left-0 bg-transparent pointer-events-none">
      <div className="pointer-events-auto">
        <Logo size="md" />
      </div>
      
      <div className="flex items-center gap-2 text-xs text-white/90 font-light bg-black/40 px-3 py-2 rounded-lg border border-white/10 backdrop-blur-md pointer-events-auto">
        <span className="w-2 h-2 rounded-full bg-[#ff0000] flex-shrink-0 animate-pulse"></span>
        <span><strong className="text-white">Red Flag Engine™</strong> enabled</span>
      </div>
    </header>
  );
}
