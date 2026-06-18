export default function Footer() {
  return (
    <footer className="bg-midnight-navy dark:bg-obsidian full-width border-t border-outline/20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-stack-lg px-margin-desktop py-stack-lg max-w-container-max mx-auto">
        <div className="col-span-1 md:col-span-1">
          <a className="inline-block mb-6" href="/">
            <img alt="UmrahCenter Logo" className="h-12 w-auto" src="https://res.cloudinary.com/dybtnaulp/image/upload/v1781777702/ChatGPT_Image_Jun_18_2026_03_41_47_PM_1_q5mkdw.png"/>
          </a>
          <p className="text-on-secondary-container dark:text-secondary-fixed-dim font-body-md text-body-md mb-6">
            Your partner for a sacred journey. Providing comprehensive Umrah services to international travelers worldwide.
          </p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-pure-white hover:bg-sacred-gold transition-colors" href="#"><span className="material-symbols-outlined text-sm">link</span></a>
            <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-pure-white hover:bg-sacred-gold transition-colors" href="#"><span className="material-symbols-outlined text-sm">photo_camera</span></a>
            <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-pure-white hover:bg-sacred-gold transition-colors" href="#"><span className="material-symbols-outlined text-sm">play_arrow</span></a>
          </div>
        </div>
        <div>
          <h4 className="text-pure-white font-headline-sm mb-6">Quick Links</h4>
          <ul className="space-y-3">
            <li><a className="text-on-secondary-container dark:text-secondary-fixed-dim hover:text-pure-white hover:translate-x-1 transition-transform duration-200 inline-block font-label-sm text-label-sm" href="#">About Us</a></li>
            <li><a className="text-sacred-gold font-semibold hover:translate-x-1 transition-transform duration-200 inline-block font-label-sm text-label-sm" href="#">Umrah Packages</a></li>
            <li><a className="text-on-secondary-container dark:text-secondary-fixed-dim hover:text-pure-white hover:translate-x-1 transition-transform duration-200 inline-block font-label-sm text-label-sm" href="#">Hajj 2024</a></li>
            <li><a className="text-on-secondary-container dark:text-secondary-fixed-dim hover:text-pure-white hover:translate-x-1 transition-transform duration-200 inline-block font-label-sm text-label-sm" href="#">Visa Services</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-pure-white font-headline-sm mb-6">Support</h4>
          <ul className="space-y-3">
            <li><a className="text-on-secondary-container dark:text-secondary-fixed-dim hover:text-pure-white hover:translate-x-1 transition-transform duration-200 inline-block font-label-sm text-label-sm" href="#">Contact Us</a></li>
            <li><a className="text-on-secondary-container dark:text-secondary-fixed-dim hover:text-pure-white hover:translate-x-1 transition-transform duration-200 inline-block font-label-sm text-label-sm" href="#">Terms &amp; Conditions</a></li>
            <li><a className="text-on-secondary-container dark:text-secondary-fixed-dim hover:text-pure-white hover:translate-x-1 transition-transform duration-200 inline-block font-label-sm text-label-sm" href="#">Privacy Policy</a></li>
            <li><a className="text-on-secondary-container dark:text-secondary-fixed-dim hover:text-pure-white hover:translate-x-1 transition-transform duration-200 inline-block font-label-sm text-label-sm" href="#">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-pure-white font-headline-sm mb-6">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sacred-gold mt-1 text-sm">call</span>
              <a className="text-on-secondary-container hover:text-pure-white font-body-md text-sm" href="tel:+966541169189">KSA : +966 54116 9189</a>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sacred-gold mt-1 text-sm">mail</span>
              <a className="text-on-secondary-container hover:text-pure-white font-body-md text-sm" href="mailto:info@umrahcenter.com">info@umrahcenter.com</a>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-sacred-gold mt-1 text-sm">location_on</span>
              <span className="text-on-secondary-container font-body-md text-sm">Ajyad Sud Street. Anwar Deafa, Second Floor. Makka Mukkarrama</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 mt-8 py-6 px-margin-desktop text-center">
        <p className="text-on-secondary-container font-label-sm text-label-sm">
          © 2024 UmrahCenter. All rights reserved. Your partner for a sacred journey.
        </p>
      </div>
    </footer>
  );
}
