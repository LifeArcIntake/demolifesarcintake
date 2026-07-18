import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  key?: React.Key;
}

export function Card({ children, className = '', ...props }: CardProps) {
  return (
    <div className={`bg-black/40 backdrop-blur-xl border border-white/10 p-12 text-white ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  disabled = false
}: { 
  children: React.ReactNode, 
  onClick?: () => void, 
  variant?: 'primary' | 'secondary' | 'outline',
  className?: string,
  disabled?: boolean
}) {
  const baseStyle = "px-8 py-4 font-light tracking-widest text-xs uppercase transition-all duration-500 flex items-center justify-center";
  const variants = {
    primary: "bg-[#111111] text-[#f5f1f1] hover:bg-black border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]",
    secondary: "bg-transparent text-white hover:bg-white/5 border border-white/20 hover:border-white/50",
    outline: "border border-white/20 text-white hover:border-white/40 hover:bg-white/5"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${disabled ? 'opacity-40 cursor-not-allowed transform-none hover:shadow-none' : ''} ${className}`}
    >
      {children}
    </button>
  );
}

export function Input({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <label className="text-[10px] uppercase tracking-[0.3em] font-light text-white">{label}</label>
      <input 
        {...props} 
        className="w-full bg-black/20 border-b border-white/20 px-0 py-3 focus:outline-none focus:border-white transition-all placeholder:text-white/90 font-light text-white text-base rounded-none"
      />
    </div>
  );
}

export function Textarea({ label, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <label className="text-[10px] uppercase tracking-[0.3em] font-light text-white">{label}</label>
      <textarea 
        {...props} 
        className="w-full min-h-[100px] bg-black/20 border-b border-white/20 px-0 py-3 focus:outline-none focus:border-white transition-all placeholder:text-white/90 font-light text-white text-base rounded-none resize-y"
      />
    </div>
  );
}

export function RedFlag({ active = true, className = '' }: { active?: boolean, className?: string }) {
  if (!active) return null;
  return (
    <span className={`relative flex h-2 w-2 ${className}`} title="Red Flag Engine™ Alert">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff0000] opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff0000]"></span>
    </span>
  );
}
