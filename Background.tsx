// @ts-ignore
import backgroundUrl from '../assets/images/swirling_documents_law_office_bg_1784024614010.jpg';

export default function Background({ isFirstPage = true }: { isFirstPage?: boolean }) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] bg-[#2c2c2c]">
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${isFirstPage ? 'opacity-100' : 'opacity-15'}`}
        style={{ backgroundImage: `url(${backgroundUrl})` }}
      ></div>
    </div>
  );
}
