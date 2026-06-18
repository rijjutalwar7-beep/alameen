export default function ProfessionalPacking() {
  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop bg-midnight-navy text-pure-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
        <div className="md:w-1/2">
          <h4 className="text-sacred-gold font-label-lg text-label-lg uppercase tracking-wider mb-2">Exclusive Pilgrim Service</h4>
          <h2 className="font-display-lg text-display-lg mb-6 text-pure-white">Professional Packing &amp; Wrapping</h2>
          <p className="font-body-lg text-body-lg text-secondary-fixed-dim mb-8">
            The only company offering dedicated luggage packing and wrapping services specially designed for Umrah and Hajj pilgrims. Help pilgrims travel worry-free with secure baggage preparation.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sacred-gold mt-1">check_circle</span>
              <div>
                <h5 className="font-headline-sm text-headline-sm text-pure-white">Secure Luggage Wrapping</h5>
                <p className="text-sm text-secondary-fixed-dim">Protect your baggage with professional travel wrapping.</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sacred-gold mt-1">check_circle</span>
              <div>
                <h5 className="font-headline-sm text-headline-sm text-pure-white">Smart Pilgrim Packing</h5>
                <p className="text-sm text-secondary-fixed-dim">Organized packing assistance tailored for pilgrims.</p>
              </div>
            </li>
          </ul>
          <div className="flex gap-4">
            <button className="bg-sacred-gold text-on-primary px-6 py-3 rounded-full font-label-lg text-label-lg hover:bg-primary-container transition-colors">Book Now</button>
            <button className="border border-outline-variant text-pure-white px-6 py-3 rounded-full font-label-lg text-label-lg hover:bg-white/10 transition-colors">Learn More</button>
          </div>
        </div>
        <div className="md:w-1/2 relative">
          <div className="absolute -inset-4 bg-sacred-gold/20 rounded-[2rem] transform rotate-3"></div>
          <img alt="Professional luggage packing for Umrah" className="relative rounded-2xl w-full object-cover aspect-3/4 shadow-2xl" src="https://lh3.googleusercontent.com/aida/AP1WRLuQ7MUXfHW9tTG4lkMB51IJ1YGBrCVppbtx3h4P8MANivQaBJDfXIZBIy0r_O84Jq2KP-qFmqkEM-iACuPKof_DCUAdorgsKtpkwtdXDgrAKxfEik6dgn0YsoiKDp0GhRNk_HeGlHRRLcORxPsWBcJuuhh1L15kWUsIi4vUA0j52WMMrzTlxMAlEKtlxWv2tCMxcacEcOLgPNqm7H6F-e8La3qwXd5OSBGLTD-Jl-55BPR6lzggsySiKg"/>
        </div>
      </div>
    </section>
  );
}
