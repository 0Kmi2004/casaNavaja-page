import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BarberService,
  CRAFT_TOOLS_IMAGE,
  SERVICES,
  ServiceCategory,
} from '../data/barbershop';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (service: BarberService) => void;
}

const CATEGORY_TABS: { id: 'todos' | ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'cabello', label: 'Cabello' },
  { id: 'barba', label: 'Barba & Navaja' },
  { id: 'rituales', label: 'Rituales' },
];

export function ServicesSection({ selectedServiceId, onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'todos' | ServiceCategory>('todos');

  const filteredServices =
    activeCategory === 'todos'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="servicios" className="py-16 lg:py-24 border-b border-stone-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm text-[#8C5E23] font-medium mb-2">Carta de Servicios</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#171614]"
              style={{ textWrap: 'balance' }}
            >
              Técnica tradicional, ritmo pausado.
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filtrar servicios por categoría"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6] rounded-lg border border-stone-200 self-start md:self-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-[#171614] shadow-sm'
                      : 'text-stone-600 hover:text-[#171614]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative & Craft Still Life */}
          <div className="lg:col-span-4 space-y-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200 bg-[#EFECE6]">
              <ResilientImage
                src={CRAFT_TOOLS_IMAGE}
                alt="Tijeras de acero japonés, navaja barbera, brocha de tejón y tónico en botella ámbar"
                fallbackTitle="Herramientas de Oficio"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-2xl font-semibold text-[#171614]">
                Qué incluye cada visita
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Cada cita comienza con una consulta breve sobre crecimiento, remolinos y rutina
                diaria de peinado. Terminamos siempre con lavado en camilla, toalla caliente con
                aceite esencial de eucalipto y revisión de contornos.
              </p>
              <p className="text-xs text-stone-500 pt-1">
                Precios finales con IVA incluido · Cancelación gratuita hasta 2 h antes.
              </p>
            </div>
          </div>

          {/* Right Numbered Service Directory */}
          <div className="lg:col-span-8 divide-y divide-stone-200 border-t border-b border-stone-200">
            {filteredServices.map((service) => {
              const isSelected = selectedServiceId === service.id;
              return (
                <article
                  key={service.id}
                  className={`py-6 sm:py-7 px-3 sm:px-4 transition-colors duration-150 ${
                    isSelected ? 'bg-[#EFECE6]/70' : 'hover:bg-[#EFECE6]/40'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-xl">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-stone-500 tabular-nums">
                          {service.index}.
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-[#171614]">
                          {service.name}
                        </h3>
                      </div>

                      <p className="text-sm text-stone-600 leading-relaxed pl-0 sm:pl-7">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 pl-0 sm:pl-7 pt-1">
                        <span>{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.includes}</span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-1 sm:pt-0">
                      <div className="text-left sm:text-right">
                        <p className="font-mono text-lg font-medium text-[#171614] tabular-nums">
                          {service.price} €
                        </p>
                        <p className="font-mono text-xs text-stone-500 tabular-nums">
                          {service.duration} min
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#171614] text-[#FAF9F6] border-[#171614]'
                            : 'bg-white text-[#171614] border-stone-300 hover:border-[#171614]'
                        }`}
                      >
                        <span>{isSelected ? 'Seleccionado' : 'Reservar'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
