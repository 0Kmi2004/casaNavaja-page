interface FooterProps {
  onNavigateAdmin?: () => void;
}

export function Footer({ onNavigateAdmin }: FooterProps) {
  return (
    <footer className="bg-[#141413] text-stone-400 border-t border-stone-800">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-stone-800">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#inicio"
              className="font-display text-2xl font-semibold tracking-tight text-[#FAF9F6] inline-block"
            >
              Casa Navaja
            </a>
            <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
              Barbería artesanal en Madrid dedicada al corte a tijera, degradados limpios y
              rituales de afeitado tradicional.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="text-[#FAF9F6] font-medium mb-3">Navegación</p>
            <ul className="space-y-2">
              <li>
                <a href="#servicios" className="hover:text-[#FAF9F6] transition-colors">
                  Servicios y Tarifas
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-[#FAF9F6] transition-colors">
                  Galería de Cortes
                </a>
              </li>
              <li>
                <a href="#barberos" className="hover:text-[#FAF9F6] transition-colors">
                  Maestros Barberos
                </a>
              </li>
              <li>
                <a href="#reservar" className="hover:text-[#FAF9F6] transition-colors">
                  Reservar Cita
                </a>
              </li>
              <li>
                <a
                  href="#/admin"
                  onClick={(e) => {
                    if (onNavigateAdmin) {
                      e.preventDefault();
                      onNavigateAdmin();
                    }
                  }}
                  className="hover:text-[#FAF9F6] transition-colors"
                >
                  Administración
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <p className="text-[#FAF9F6] font-medium mb-3">Salón &amp; Horario</p>
            <p>Calle de Velázquez 48, 28001 Madrid</p>
            <p className="font-mono tabular-nums">Tel. +34 910 482 190</p>
            <p className="font-mono tabular-nums">Martes a Domingo · 10:00 – 20:30</p>
            <p className="text-xs text-stone-500 pt-1">Lunes cerrado por descanso del equipo.</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Casa Navaja. Todos los derechos reservados.</p>
          <p>Barrio de Salamanca · Madrid</p>
        </div>
      </div>
    </footer>
  );
}
