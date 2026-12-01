import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section id="inicio" className="border-b border-stone-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-sm text-stone-600 mb-4 flex items-center gap-2">
                <span>Barbería de Oficio</span>
                <span aria-hidden="true">·</span>
                <span>Calle de Velázquez 48, Madrid</span>
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[#171614] leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.35rem, 4vw, 3.75rem)', textWrap: 'balance' }}
              >
                El arte del corte clásico y la navaja de precisión.
              </h1>

              <p className="text-base text-stone-600 leading-relaxed max-w-md mb-8">
                Trabajamos cada corte a tijera sobre la fisonomía real de tu rostro, acompañado de
                vapor herbal, toalla caliente y cosmética botánica sin prisas.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#171614] text-[#FAF9F6] rounded-lg hover:bg-[#8C5E23] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5E23] focus-visible:ring-offset-2"
                >
                  <span>Reservar Cita Online</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#servicios"
                  className="text-sm font-medium text-[#171614] underline underline-offset-4 decoration-stone-300 hover:decoration-[#8C5E23] transition-colors whitespace-nowrap shrink-0"
                >
                  Ver carta de servicios
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-stone-200 hidden lg:block">
              <p className="text-xs text-stone-500">
                Sesiones individuales de 30 a 75 minutos con diagnóstico previo incluido.
              </p>
            </div>
          </div>

          {/* Right Visual Anchor */}
          <div className="lg:col-span-7">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-stone-200 bg-[#EFECE6]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Interior artesanal de Casa Navaja con sillones de cuero negro, estaciones de nogal y luz natural"
                fallbackTitle="Salón Casa Navaja"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Strip */}
        <div className="mt-10 lg:mt-14 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs text-stone-500 mb-1">Horario del Salón</p>
            <p className="text-sm font-medium text-[#171614] font-mono tabular-nums">
              Mar – Dom · 10:00 – 20:30
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500 mb-1">Cortes &amp; Degradados</p>
            <p className="text-sm font-medium text-[#171614] font-mono tabular-nums">
              Desde 28 € · 45 min
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500 mb-1">Barba &amp; Toalla Caliente</p>
            <p className="text-sm font-medium text-[#171614] font-mono tabular-nums">
              Desde 22 € · 30 min
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500 mb-1">Confirmación Inmediata</p>
            <p className="text-sm font-medium text-[#171614]">Reserva online sin prepago</p>
          </div>
        </div>
      </div>
    </section>
  );
}
