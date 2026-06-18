const durations = ['3 Days', '5 Days', '8 Days', '10 Days', '14 Days', '20 Days', '25 Days', '30 Days'];

export default function DurationPackages() {
  return (
    <section className="bg-surface py-20 px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display-lg text-display-lg text-on-surface mb-4">Choose Your Ideal Umrah Duration</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Packages tailored for every schedule — from quick spiritual getaways to extended stays.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-12 overflow-x-auto pb-4">
          {durations.map((duration, idx) => (
            <button key={idx} className={`px-4 py-2 rounded-full border font-label-lg text-label-lg whitespace-nowrap transition-colors ${idx === 0 ? 'border-sacred-gold text-sacred-gold bg-sacred-gold/10' : 'border-surface-variant text-on-surface-variant hover:border-sacred-gold hover:text-sacred-gold'}`}>
              {duration}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-pure-white rounded-2xl overflow-hidden soft-shadow group flex flex-col h-full border border-surface-variant">
            <div className="h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida/AP1WRLt0ej9VBV0K63pUuq4Ljktc49MeFJiPPUw0SwRyaTL-mWrptb1yoQ5jHUFhhKSBbSYW8fLnatk7sisgQ4g66GsK_1ktRuvCejdyteTRRKehHIfYifLvgWusR92Vb5saXp-u2Y4tSlXCPmiRjqD_g5SYpKD0Z8LwS-4-MchVmqfoeM3v8-WXFc0V53ZIFz9bDsuUCUL6xUtLngrmA3rlMRuPf2-rW3J5w2rYBH4QVjwTzkRYNwe152yHnA')"}}></div>
              <div className="absolute top-4 left-4 bg-pure-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-label-sm text-label-sm text-midnight-navy">Weekend Express</div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">03 Days Umrah</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">For working professionals who only have one weekend</p>
              <div className="flex items-center gap-4 mb-6 mt-auto">
                <div className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-sacred-gold text-sm">bed</span> 2N Makkah</div>
                <div className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-sacred-gold text-sm">bed</span> 1N Madinah</div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-surface-variant">
                <span className="text-sm font-medium text-on-surface-variant">Quick Spiritual Reset</span>
                <a className="text-sacred-gold font-label-lg text-label-lg hover:text-primary transition-colors" href="#">Explore</a>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="bg-pure-white rounded-2xl overflow-hidden soft-shadow group flex flex-col h-full border border-surface-variant">
            <div className="h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida/AP1WRLsBlujJ1Lgcy44IG0xAydk6eYeAG_5ho3Aa9TjEJLKSpOlw3o4XS3Hc8vvc0BOatCdplE4lhiTPqh1qv78Js7-gKO0p7FZjQDLA0v6BUBHlODStjcZr-f4B_G4oPeo0fthnzBH8PHdwdDiiGXXoQfMgtl-7JnKAJ211lj4dYA0d1k4ricvZZ9W8g_bbTUsQPUXyc6VbU_UK2g7q5StSSI3eNxDCs2ekp6wiN9R7P9ij__TFiraGRyMiNg')"}}></div>
              <div className="absolute top-4 left-4 bg-pure-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-label-sm text-label-sm text-midnight-navy">Long Weekend Favorite</div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">05 Days Umrah</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">Perfect for long weekends</p>
              <div className="flex items-center gap-4 mb-6 mt-auto">
                <div className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-sacred-gold text-sm">bed</span> 3N Makkah</div>
                <div className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-sacred-gold text-sm">bed</span> 2N Madinah</div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-surface-variant">
                <span></span>
                <a className="text-sacred-gold font-label-lg text-label-lg hover:text-primary transition-colors" href="#">View Details</a>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="bg-pure-white rounded-2xl overflow-hidden soft-shadow group flex flex-col h-full border border-sacred-gold/50 relative">
            <div className="absolute -top-3 -right-3 bg-error text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-md transform rotate-12">Popular!</div>
            <div className="h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida/AP1WRLuRHU9HgRFfqedbjH07YDAuzVG-N4LurRqM1liIcIGCYba9cDZfjOhyqrBaiZRCLGTvyXW6oyWDouGvWXgad3pvhqtupqvedCQygP6xOirFBfPfeHppBVelgFZktMOf0u7qQiCR0DZyRrOkmzCCio1Uh7pkDZSTMbDSr0M0MqjCEn1ZiR6r39UusvtVsFch75qT5OJKQn1GkHu0wUQB3zKy9b4LhorD2SnPrUTROAmmOxGbSbDV3yU')"}}></div>
              <div className="absolute top-4 left-4 bg-sacred-gold text-pure-white px-3 py-1 rounded-full font-label-sm text-label-sm">Popular Choice</div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">08 Days Umrah</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">A short but fulfilling trip</p>
              <div className="flex items-center gap-4 mb-6 mt-auto">
                <div className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-sacred-gold text-sm">bed</span> 5N Makkah</div>
                <div className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-sacred-gold text-sm">bed</span> 3N Madinah</div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-surface-variant">
                <span></span>
                <a className="text-sacred-gold font-label-lg text-label-lg hover:text-primary transition-colors" href="#">View Details</a>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-10">
          <button className="border-2 border-sacred-gold text-sacred-gold px-8 py-3 rounded-full font-label-lg text-label-lg hover:bg-sacred-gold hover:text-on-primary transition-colors inline-flex items-center gap-2">
            View All Durations <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
}
