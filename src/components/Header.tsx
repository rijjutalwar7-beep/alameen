import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-pure-white/95 shadow-sm docked full-width top-0 z-50 sticky backdrop-blur-md">
      <div className="flex justify-between items-center w-full px-margin-desktop py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-4">
          <a className="flex items-center" href="/">
            <img alt="UmrahCenter Logo" className="h-12 w-auto" src="https://res.cloudinary.com/dybtnaulp/image/upload/v1781777702/ChatGPT_Image_Jun_18_2026_03_41_47_PM_1_q5mkdw.png"/>
          </a>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg flex items-center gap-1" href="#">Hajj <span className="material-symbols-outlined text-sm">expand_more</span></a>
          <a className="text-sacred-gold font-bold border-b-2 border-sacred-gold pb-1 font-label-lg text-label-lg flex items-center gap-1" href="#">Umrah <span className="material-symbols-outlined text-sm">expand_more</span></a>
          <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg" href="#">Hotels</a>
          <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg" href="#">Visa</a>
          <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg" href="#">Forex</a>
          <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg flex items-center gap-1" href="#">Utilities <span className="material-symbols-outlined text-sm">expand_more</span></a>
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <button className="bg-surface text-on-surface px-4 py-2 rounded-full font-label-sm text-label-sm flex items-center gap-2 hover:bg-surface-variant transition-colors border border-outline-variant/30">
            <span className="material-symbols-outlined text-sacred-gold text-sm" style={{fontVariationSettings: "'FILL' 1"}}>payments</span> INR <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
          <button className="bg-surface text-on-surface px-4 py-2 rounded-full font-label-sm text-label-sm flex items-center gap-2 hover:bg-surface-variant transition-colors border border-outline-variant/30">
            <span className="material-symbols-outlined text-sacred-gold text-sm">language</span> EN <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
          <button className="bg-sacred-gold text-on-primary px-6 py-2 rounded-full font-label-lg text-label-lg hover:bg-primary-container transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>person</span> Account <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
          <button className="text-on-surface hover:text-sacred-gold transition-colors bg-surface border border-outline-variant/30 p-2 rounded-full">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
        <button 
          className="md:hidden text-on-surface p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-pure-white border-t border-surface-variant shadow-lg py-4 px-margin-mobile flex flex-col gap-4">
          <nav className="flex flex-col gap-4">
            <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg flex items-center justify-between" href="#">Hajj <span className="material-symbols-outlined text-sm">expand_more</span></a>
            <a className="text-sacred-gold font-bold font-label-lg text-label-lg flex items-center justify-between" href="#">Umrah <span className="material-symbols-outlined text-sm">expand_more</span></a>
            <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg" href="#">Hotels</a>
            <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg" href="#">Visa</a>
            <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg" href="#">Forex</a>
            <a className="text-on-surface font-medium hover:text-sacred-gold transition-colors font-label-lg text-label-lg flex items-center justify-between" href="#">Utilities <span className="material-symbols-outlined text-sm">expand_more</span></a>
          </nav>
          <div className="flex flex-col gap-4 mt-4 pt-4 border-t border-surface-variant">
            <div className="flex gap-4">
              <button className="bg-surface text-on-surface px-4 py-2 rounded-full font-label-sm text-label-sm flex-1 flex items-center justify-center gap-2 hover:bg-surface-variant transition-colors border border-outline-variant/30">
                <span className="material-symbols-outlined text-sacred-gold text-sm" style={{fontVariationSettings: "'FILL' 1"}}>payments</span> INR <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              <button className="bg-surface text-on-surface px-4 py-2 rounded-full font-label-sm text-label-sm flex-1 flex items-center justify-center gap-2 hover:bg-surface-variant transition-colors border border-outline-variant/30">
                <span className="material-symbols-outlined text-sacred-gold text-sm">language</span> EN <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
            </div>
            <button className="bg-sacred-gold text-on-primary px-6 py-2 rounded-full font-label-lg text-label-lg hover:bg-primary-container transition-colors flex items-center justify-center gap-2 w-full">
              <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>person</span> Account
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
