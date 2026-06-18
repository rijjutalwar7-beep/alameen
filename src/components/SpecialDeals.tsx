export default function SpecialDeals() {
  return (
    <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-display-lg text-display-lg text-on-surface mb-4"><span className="text-sacred-gold">What We Can Do</span> For You</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Handpicked offers on essential Umrah services — book more, save more, and travel</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5 relative">
          <div className="absolute left-8 top-8 bottom-8 w-0.5 border-l-2 border-dashed border-sacred-gold/50 z-0"></div>
          <div className="space-y-8 relative z-10">
            {[
              { icon: 'mosque', title: 'Hajj', desc: 'The ultimate spiritual pilgrimage', primary: true },
              { icon: 'public', title: 'Umrah', desc: 'Year-round sacred visitation' },
              { icon: 'apartment', title: 'Hotel', desc: 'Premium stays near the Haram' },
              { icon: 'flight', title: 'Air tickets', desc: 'Seamless global connections' },
              { icon: 'assignment', title: 'Visa', desc: 'Fast and reliable processing' },
              { icon: 'directions_bus', title: 'Transportations', desc: 'Comfortable inter-city travel' },
              { icon: 'restaurant', title: 'Food', desc: 'Nutritious catering services' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-6 group">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-md transition-all ${item.primary ? 'bg-sacred-gold shadow-lg group-hover:scale-110' : 'bg-pure-white border-2 border-sacred-gold group-hover:bg-sacred-gold'}`}>
                  <span className={`material-symbols-outlined text-3xl ${item.primary ? 'text-on-primary' : 'text-sacred-gold group-hover:text-on-primary'}`}>{item.icon}</span>
                </div>
                <div>
                  <h3 className="font-headline-sm text-on-surface">{item.title}</h3>
                  <p className="text-sm text-on-surface-variant">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="md:col-span-7">
          <div className="relative rounded-[2rem] overflow-hidden aspect-video bg-midnight-navy shadow-2xl group cursor-pointer">
            <div className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCpVvqXU-5eqjMN1-X-tkv-vOfbcngAKCgm1ae-AKSzsWQBoX4YLIb7gvLYGrN2V2HgeWUJgL4CzP99HidQRGr36yi1b5pNJYBXqGpGTH6RgIW-3lBnjbkm6hMqxDiPKiWuoxqN5N5ONUbO-roQbRhi-EzuyalIw7Hry0ePO-qVHoxhSqsGRxj6Co1XWRmFkFTak1WfmhLx58XzYZ7YZc1bujg01YFnSBSgvVKxYfaIOxMfX0JaBRRigzP6TxpoS12kkmzzYKtDiw')" }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-sacred-gold rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-on-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-obsidian/80 to-transparent">
              <h4 className="text-pure-white font-headline-md">Experience the Sacred Journey</h4>
              <p className="text-white/80 text-sm">Watch how we facilitate your spiritual path with care and devotion.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
