export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      <button className="w-14 h-14 bg-sacred-gold rounded-full flex items-center justify-center text-on-primary shadow-lg hover:scale-110 transition-transform">
        <span className="material-symbols-outlined text-2xl">smart_toy</span>
      </button>
      <button className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform">
        <span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>chat</span>
      </button>
    </div>
  );
}
