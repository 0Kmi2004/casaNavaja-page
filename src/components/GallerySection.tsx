import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { LOOKBOOK_ITEMS, LookbookCategory, LookbookItem } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  onBookStyle: (item: LookbookItem) => void;
}

const FILTER_TABS: { id: 'todos' | LookbookCategory; label: string }[] = [
  { id: 'todos', label: 'Todos los Cortes' },
  { id: 'degradados', label: 'Degradados' },
  { id: 'clasicos', label: 'Clásicos & Tijera' },
  { id: 'barba', label: 'Barba' },
];

export function GallerySection({ onBookStyle }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<'todos' | LookbookCategory>('todos');
  const [lightboxItem, setLightboxItem] = useState<LookbookItem | null>(null);

  const visibleItems =
    activeFilter === 'todos'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  return (
    <section id="galeria" className="py-16 lg:py-24 bg-[#141413] text-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm text-[#C59B5F] font-medium mb-2">Galería de Cortes</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FAF9F6]"
              style={{ textWrap: 'balance' }}
            >
              Trabajos reales de nuestro sillón.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galería de cortes"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#1E1D1B] rounded-lg border border-stone-800 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#FAF9F6] text-[#141413]'
                      : 'text-stone-400 hover:text-[#FAF9F6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Media-First Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {visibleItems.map((item, idx) => {
            const isHeroTile = activeFilter === 'todos' && idx === 0;
            return (
              <article
                key={item.id}
                className={`group relative rounded-2xl overflow-hidden border border-stone-800 bg-[#1C1B19] ${
                  isHeroTile ? 'md:col-span-2 lg:col-span-7' : 'lg:col-span-5'
                } ${activeFilter === 'todos' && idx >= 2 ? 'lg:col-span-6' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="w-full h-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B5F]"
                  aria-label={`Ampliar fotografía de ${item.title}`}
                >
                  <div className={`${isHeroTile ? 'aspect-[16/11]' : 'aspect-[4/3]'} w-full overflow-hidden`}>
                    <ResilientImage
                      src={item.image}
                      alt={`${item.title} realizado por ${item.barberName}`}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Measured Contrast Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-black/50 border border-white/15 flex items-center justify-center text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-300 mb-1.5">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.barberName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.duration} min</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#1C1B19] border border-stone-800 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Cerrar vista ampliada"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-black/70 border border-stone-700 text-white flex items-center justify-center hover:bg-[#8C5E23] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-7 bg-black aspect-[4/3] md:aspect-auto">
              <ResilientImage
                src={lightboxItem.image}
                alt={`${lightboxItem.title} por ${lightboxItem.barberName}`}
                fallbackTitle={lightboxItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 text-[#FAF9F6]">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#C59B5F]">
                  <span>{lightboxItem.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{lightboxItem.duration} min</span>
                </div>

                <h3 id="lightbox-title" className="font-display text-3xl font-semibold tracking-tight">
                  {lightboxItem.title}
                </h3>

                <p className="text-sm text-stone-300 leading-relaxed">{lightboxItem.technique}</p>

                <div className="pt-3 border-t border-stone-800 space-y-2 text-xs text-stone-400">
                  <p>
                    <span className="text-stone-200 font-medium">Recomendado para: </span>
                    {lightboxItem.recommendedFor}
                  </p>
                  <p>
                    <span className="text-stone-200 font-medium">Ejecución: </span>
                    {lightboxItem.barberName}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const chosen = lightboxItem;
                  setLightboxItem(null);
                  onBookStyle(chosen);
                }}
                className="w-full py-3 px-5 text-sm font-medium bg-[#FAF9F6] text-[#141413] rounded-lg hover:bg-[#C59B5F] hover:text-[#141413] transition-colors"
              >
                Reservar este estilo
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
