import { Barber, BARBERS } from '../data/barbershop';

interface BarbersSectionProps {
  selectedBarberId: string;
  onSelectBarber: (barber: Barber) => void;
}

export function BarbersSection({ selectedBarberId, onSelectBarber }: BarbersSectionProps) {
  return (
    <section id="barberos" className="py-16 lg:py-24 border-b border-stone-200 bg-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-sm text-[#8C5E23] font-medium mb-2">El Equipo</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#171614] mb-3"
            style={{ textWrap: 'balance' }}
          >
            Tres maestros dedicados a un único oficio.
          </h2>
          <p className="text-base text-stone-600 leading-relaxed">
            Sin rotación ni prisas. Puedes reservar siempre con tu barbero de cabecera o elegir
            según la especialidad que requiera tu corte.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {BARBERS.map((barber) => {
            const isSelected = selectedBarberId === barber.id;
            return (
              <article
                key={barber.id}
                className={`p-7 rounded-2xl border transition-colors duration-150 flex flex-col justify-between gap-6 ${
                  isSelected
                    ? 'bg-[#EFECE6] border-[#8C5E23]'
                    : 'bg-white border-stone-200 hover:border-stone-400'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div
                      aria-hidden="true"
                      className="w-12 h-12 rounded-xl border border-stone-300 bg-[#FAF9F6] flex items-center justify-center font-display text-lg font-semibold text-[#171614]"
                    >
                      {barber.initials}
                    </div>
                    <span className="font-mono text-xs text-stone-500 tabular-nums">
                      {barber.experienceYears} años de oficio
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#171614]">
                      {barber.name}
                    </h3>
                    <p className="text-xs text-[#8C5E23] font-medium mt-0.5">{barber.role}</p>
                  </div>

                  <p className="text-sm text-stone-600 leading-relaxed">{barber.bio}</p>

                  <p className="text-xs text-stone-500 pt-2 border-t border-stone-200/80">
                    Especialidad: {barber.specialty}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectBarber(barber)}
                  className={`w-full py-2.5 px-4 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#171614] text-[#FAF9F6] border-[#171614]'
                      : 'bg-[#FAF9F6] text-[#171614] border-stone-300 hover:border-[#171614]'
                  }`}
                >
                  {isSelected ? 'Barbero seleccionado' : `Reservar con ${barber.name.split(' ')[0]}`}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
