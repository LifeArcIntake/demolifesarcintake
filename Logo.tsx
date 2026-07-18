import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'inline';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  if (size === 'inline') {
    return (
      <span className={`inline-flex items-baseline leading-none whitespace-nowrap ${className}`}>
        <span className="font-normal text-white" style={{ fontFamily: 'Lexend Thin, sans-serif' }}>Life'sArc</span>
        <span className="font-normal text-white drop-shadow-[0_0_2px_rgba(255,255,255,0.6)]" style={{ fontFamily: 'Lexend ExtraLight, sans-serif' }}>InTake</span>
        <sup className="text-[0.6em] font-normal relative -top-[0.4em] ml-[1px] text-white">™</sup>
        <span className="text-[#ff0000] font-[900] relative ml-[1px]">.</span>
      </span>
    );
  }

  const sizes = {
    sm: { top: 'text-[16px] lg:text-[20px] mb-[-2px] lg:mb-[-4px] text-white', bottom: 'text-[28px] lg:text-[36px] leading-[30px] lg:leading-[38px] text-white', sup: 'text-[8px] lg:text-[10px] -top-3 lg:-top-5', dot: 'text-[16px] lg:text-[20px]' },
    md: { top: 'text-[20px] text-[#7c7777]', bottom: 'font-normal text-[36px] -mt-[6px] leading-[44px] text-white', sup: 'text-[10px] lg:text-[12px] -top-5 lg:-top-8', dot: 'text-[24px] lg:text-[32px]' },
    lg: { top: 'text-[32px] lg:text-[48px] mb-[-6px] lg:mb-[-12px] text-white', bottom: 'text-[56px] lg:text-[84px] leading-[60px] lg:leading-[88px] text-white', sup: 'text-[12px] lg:text-[16px] -top-7 lg:-top-10', dot: 'text-[32px] lg:text-[48px]' }
  };

  const s = sizes[size];

  return (
    <div className={`flex flex-col items-start ${className}`}>
      <span className={`font-normal ${s.top} z-10 relative tracking-wide -ml-[2px]`} style={{ fontFamily: 'Lexend Thin, sans-serif' }}>Life'sArc</span>
      <div className="flex items-baseline leading-none">
        <span className={`font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.7)] ${s.bottom} tracking-tight`} style={{ fontFamily: 'Lexend ExtraLight, sans-serif' }}>InTake</span>
        <sup className={`text-white font-normal ${s.sup} relative ml-1`}>™</sup>
        <span 
          className={`text-[#ff0000] ${s.dot} font-[900] relative ml-1`} 
          title="Red Flag Engine™ (Patent Pending)"
        >
          .
        </span>
      </div>
      <span 
        className={`font-light text-white text-[14px] lg:text-[17px] tracking-wide text-left ${size === 'md' ? '' : 'mt-2'}`}
        style={size === 'md' ? { paddingBottom: '-2px', paddingTop: '-4px', marginTop: '-7px' } : undefined}
      >
        Intake, Organized and Stable
      </span>
    </div>
  );
}
