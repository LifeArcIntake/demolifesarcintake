import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#4e4f51]/20 bg-[#d2cde2]/60 backdrop-blur-md text-[#4e4f51] py-4 px-4 flex flex-col items-center gap-3 text-[11px] font-light z-20 relative shrink-0 mt-auto text-center">
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-2">
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1">
          <strong className="font-bold text-[#4e4f51] text-[13px]">Life'sArcIntake™<span className="text-[#ff0000]">.</span></strong>
          <span className="inline text-[#4e4f51]/70">|</span>
          <span>Structured Intake Infrastructure for High-Stakes Life Events</span>
          <span className="inline text-[#4e4f51]/70">|</span>
          <span>Version 1.0 Demo</span>
          <span className="inline text-[#4e4f51]/70">|</span>
          <span>Patent Pending</span>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1">
          <span>© 2026 Life'sArc™. All Rights Reserved.</span>
          <span className="inline text-[#4e4f51]/70">|</span>
          <span>Designed and Created by <strong className="font-medium text-[#4e4f51]">Tamula Denton</strong>, Founder & Creator</span>
        </div>
      </div>
      
      <div className="w-full max-w-3xl mx-auto pt-2 border-t border-[#4e4f51]/10 text-[10px] text-[#4e4f51]">
        <strong className="text-[#4e4f51] uppercase tracking-widest mr-2">Demo Notice</strong> 
        This demonstration is provided for evaluation purposes only. Features shown represent the Life'sArcIntake™ concept and may evolve.
      </div>
    </footer>
  );
}
