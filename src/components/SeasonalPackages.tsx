export default function SeasonalPackages() {
  return (
    <section className="py-20 px-margin-mobile md:px-margin-desktop bg-surface max-w-container-max mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-display-lg text-display-lg text-on-surface mb-4">Seasonal Packages</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Plan, book, and embark on your dream adventure with our expert guidance and tailored experiences.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Makkah (Large) */}
        <div className="md:col-span-8 group relative rounded-3xl overflow-hidden h-80 shadow-md">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida/AP1WRLvqtscyS23BJBy6HUP1iBP8pU5V_u7aja6aoDAaQZVu_2iDeL_2mwxIXTakIWlDwXAuAHVpFcSJ5L6HlnU1uUDGkNSbpF3y0kxRiQC7uKrO_VRIHA8wtqnSwDsDPQU2TuMnjL6EziiGgaybMK7VrsJFhqzOppd6xKnum5ipz_0paOdu4ZxeSUMColY8qZxzj8bYl7BTuvnpAsr1z7bpefH754O5PbDjTyfjVOfL-lZfdPUEgixkcWWXzA')"}}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <span className="text-sacred-gold font-label-sm text-label-sm uppercase tracking-wider mb-2 block">Holiest City</span>
            <h3 className="text-pure-white font-headline-lg text-headline-lg mb-2">Makkah</h3>
            <div className="flex justify-between items-end">
              <p className="text-white/80 text-sm max-w-md hidden md:block">The holiest city in Islam — home of the Kaaba and every pilgrim's ultimate destination.</p>
              <a className="bg-sacred-gold/90 backdrop-blur text-on-primary px-5 py-2 rounded-full text-sm font-medium hover:bg-sacred-gold transition-colors inline-flex items-center gap-1" href="#">Explore <span className="material-symbols-outlined text-xs">arrow_forward</span></a>
            </div>
          </div>
        </div>
        {/* Madinah (Small) */}
        <div className="md:col-span-4 group relative rounded-3xl overflow-hidden h-80 shadow-md">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida/AP1WRLvSSaGFhhLar4-O9bWv0RpKoV9zKn3Tmq9bdqrGT2qMktHlIidpNbDYNdfo0s6p3dLSWtHI-bUdiqG0b-AO_jeVwoXv15TQwnEQHX-QwPAVw6DUooDFCuSWJisvvSqLCzMXZHpiX0Pm3GCVkW5qjtEYDcI5tQ541wqbpCevIi6kXVwzMMdHwBtkMzCAY7qFmaBqGn8uyQYOzXzFwCE3N-qczwOHc0lQj_xNo2HiPUUXlihhgh4GoCUM')"}}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <span className="text-sacred-gold font-label-sm text-label-sm uppercase tracking-wider mb-2 block">Spiritual Heart</span>
            <h3 className="text-pure-white font-headline-md text-headline-md mb-3">Madinah</h3>
            <a className="text-pure-white/90 text-sm font-medium hover:text-sacred-gold transition-colors inline-flex items-center gap-1" href="#">View Packages <span className="material-symbols-outlined text-xs">arrow_forward</span></a>
          </div>
        </div>
        {/* Al Ula (Small) */}
        <div className="md:col-span-4 group relative rounded-3xl overflow-hidden h-64 shadow-md">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida/AP1WRLvh6wLE4-SVlLEXNUEwZPP80X0e2SblW5LgVEEBrtBOHo6NbA3ydR9hAUwzmREUgTEXSuY47OTWRSLd_3ByZSs_RqUGyPe6bpc20_3qZ6NLFtg2Dhyz0QbjJyyVEv-Ysi4mIELLLKnmYeVtGzARISRNxExEim2by22wIdQvJyVcYqq2s03P_bTIQt3ivTRfw4uutYMTrDoaZppOmyWHtWDHaMNmUwERLBgW-WFi72rTzEGlncrsIN_4fQ')"}}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <span className="text-sacred-gold font-label-sm text-label-sm uppercase tracking-wider mb-2 block">Heritage Wonder</span>
            <h3 className="text-pure-white font-headline-md text-headline-md mb-3">Al Ula</h3>
            <a className="text-pure-white/90 text-sm font-medium hover:text-sacred-gold transition-colors inline-flex items-center gap-1" href="#">Discover <span className="material-symbols-outlined text-xs">arrow_forward</span></a>
          </div>
        </div>
        {/* Placeholder for Jeddah/Riyadh */}
        <div className="md:col-span-8 bg-surface-container rounded-3xl p-8 flex flex-col justify-center items-center text-center border border-dashed border-outline-variant">
          <span className="material-symbols-outlined text-4xl text-sacred-gold mb-4">explore</span>
          <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Explore More Destinations</h3>
          <p className="text-on-surface-variant mb-6">Discover Jeddah, Riyadh, and other beautiful cities.</p>
          <button className="border border-on-surface text-on-surface px-6 py-2 rounded-full font-label-sm hover:bg-surface-variant transition-colors">View All Cities</button>
        </div>
      </div>
    </section>
  );
}
