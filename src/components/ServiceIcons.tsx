const services = [
  { icon: 'mosque', label: 'Hajj' },
  { icon: 'public', label: 'Umrah' },
  { icon: 'dark_mode', label: 'Ramzan' },
  { icon: 'apartment', label: 'Hotels' },
  { icon: 'assignment', label: 'Visa' },
  { icon: 'payments', label: 'Forex' },
  { icon: 'restaurant', label: 'Catering' },
  { icon: 'directions_bus', label: 'Transport' },
];

export default function ServiceIcons() {
  return (
    <section className="bg-pure-white py-stack-lg border-b border-surface-variant relative z-20 -mt-10 rounded-t-3xl max-w-container-max mx-auto shadow-sm">
      <div className="grid grid-cols-4 md:grid-cols-8 gap-4 px-margin-mobile md:px-margin-desktop">
        {services.map((service, idx) => (
          <a key={idx} className="flex flex-col items-center gap-2 group" href="#">
            <div className="w-16 h-16 rounded-2xl border border-surface-variant flex items-center justify-center group-hover:border-sacred-gold transition-colors">
              <span className="material-symbols-outlined text-sacred-gold text-3xl">{service.icon}</span>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant group-hover:text-sacred-gold transition-colors">{service.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
