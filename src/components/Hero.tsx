export default function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 w-full h-full" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCpVvqXU-5eqjMN1-X-tkv-vOfbcngAKCgm1ae-AKSzsWQBoX4YLIb7gvLYGrN2V2HgeWUJgL4CzP99HidQRGr36yi1b5pNJYBXqGpGTH6RgIW-3lBnjbkm6hMqxDiPKiWuoxqN5N5ONUbO-roQbRhi-EzuyalIw7Hry0ePO-qVHoxhSqsGRxj6Co1XWRmFkFTak1WfmhLx58XzYZ7YZc1bujg01YFnSBSgvVKxYfaIOxMfX0JaBRRigzP6TxpoS12kkmzzYKtDiw')", backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="absolute inset-0 hero-overlay"></div>
      </div>
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-stack-lg">
        <span className="bg-surface-container/20 backdrop-blur-sm text-sacred-gold px-4 py-1.5 rounded-full font-label-sm text-label-sm uppercase tracking-widest border border-sacred-gold/30 flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">auto_awesome</span> Umrah Packages
        </span>
        <h1 className="text-pure-white font-display-lg text-display-lg md:font-display-lg md:text-display-lg leading-tight">
          Travel With Purpose,<br/>Toward Mercy &amp; Light
        </h1>
        <p className="text-surface-container-high font-body-lg text-body-lg max-w-2xl">
          A spiritual voyage to Makkah — where every step echoes with mercy, peace, and divine closeness.
        </p>
        <button className="mt-4 bg-sacred-gold text-on-primary px-8 py-4 rounded-full font-label-lg text-label-lg hover:bg-primary-container hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 soft-shadow">
          Explore Packages <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>
    </section>
  );
}
