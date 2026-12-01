import heroBarbershopImg from '../assets/images/hero_barbershop_interior_1796027239799.jpg';
import cutClassicFadeImg from '../assets/images/cut_classic_fade_1796027240243.jpg';
import cutPompadourTaperImg from '../assets/images/cut_pompadour_taper_1796027241026.jpg';
import cutBeardSculptImg from '../assets/images/cut_beard_sculpt_1796027241677.jpg';
import cutLongScissorImg from '../assets/images/cut_long_scissor_1796027240941.jpg';
import barberCraftToolsImg from '../assets/images/barber_craft_tools_1796027242722.jpg';

export type ServiceCategory = 'cabello' | 'barba' | 'rituales';

export interface BarberService {
  id: string;
  index: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  duration: number;
  price: number;
  description: string;
  includes: string;
}

export interface Barber {
  id: string;
  initials: string;
  name: string;
  role: string;
  experienceYears: number;
  specialty: string;
  bio: string;
}

export type LookbookCategory = 'degradados' | 'clasicos' | 'barba';

export interface LookbookItem {
  id: string;
  title: string;
  category: LookbookCategory;
  categoryLabel: string;
  image: string;
  barberId: string;
  barberName: string;
  serviceId: string;
  duration: number;
  technique: string;
  recommendedFor: string;
  featured?: boolean;
}

export const HERO_IMAGE = heroBarbershopImg;
export const CRAFT_TOOLS_IMAGE = barberCraftToolsImg;

export const SERVICES: BarberService[] = [
  {
    id: 'corte-autor',
    index: '01',
    name: 'Corte de Autor a Tijera',
    category: 'cabello',
    categoryLabel: 'Cabello',
    duration: 45,
    price: 28,
    description:
      'Diagnóstico de fisonomía, corte estructurado con tijera japonesa, lavado relajante con tónico herbal y peinado con cera mate.',
    includes: 'Diagnóstico · Lavado · Peinado',
  },
  {
    id: 'skin-fade-precision',
    index: '02',
    name: 'Degradado Skin Fade & Textura',
    category: 'cabello',
    categoryLabel: 'Cabello',
    duration: 45,
    price: 30,
    description:
      'Transición gradual milimétrica a cero con navaja en contornos, texturizado superior y acabado limpio en nuca y patillas.',
    includes: 'Degradado a cero · Contorno a navaja',
  },
  {
    id: 'ritual-barba-navaja',
    index: '03',
    name: 'Esculpido de Barba & Toalla Caliente',
    category: 'barba',
    categoryLabel: 'Barba & Navaja',
    duration: 30,
    price: 22,
    description:
      'Perfilado geométrico con navaja tradicional, vapor de eucalipto, doble toalla caliente, bálsamo de cedro y aceite nutritivo.',
    includes: 'Vapor herbal · Toalla caliente · Aceite',
  },
  {
    id: 'afeitado-clasico',
    index: '04',
    name: 'Afeitado Tradicional a Navaja',
    category: 'barba',
    categoryLabel: 'Barba & Navaja',
    duration: 45,
    price: 26,
    description:
      'Doble pasada a favor y contrapelo con jabón artesanal batido en cuenco con brocha de tejón y cierre frío calmante.',
    includes: 'Brocha de tejón · Piedra de alumbre',
  },
  {
    id: 'ritual-casa-navaja',
    index: '05',
    name: 'Ritual Completo Casa Navaja',
    category: 'rituales',
    categoryLabel: 'Rituales',
    duration: 75,
    price: 46,
    description:
      'Nuestra sesión insignia: corte de autor o degradado de precisión combinado con el ritual completo de barba y masaje craneal.',
    includes: 'Corte · Barba · Masaje craneal',
  },
  {
    id: 'mantenimiento-express',
    index: '06',
    name: 'Perfilado Rápido & Contornos',
    category: 'cabello',
    categoryLabel: 'Cabello',
    duration: 20,
    price: 16,
    description:
      'Limpieza entre cortes de nuca, orejas, patillas y línea frontal de barba para mantener la geometría impecable.',
    includes: 'Contornos · Limpieza de nuca',
  },
];

export const BARBERS: Barber[] = [
  {
    id: 'mateo-valdivia',
    initials: 'MV',
    name: 'Mateo Valdivia',
    role: 'Maestro Barbero & Director',
    experienceYears: 12,
    specialty: 'Skin fades milimétricos y arquitectura craneal',
    bio: 'Formado entre Madrid y Londres. Especializado en degradados limpios, crops texturizados y proporciones adaptadas a cada rostro.',
  },
  {
    id: 'julian-ortega',
    initials: 'JO',
    name: 'Julián Ortega',
    role: 'Especialista en Tijera & Clásicos',
    experienceYears: 9,
    specialty: 'Cortes largos, raya lateral y pompadour',
    bio: 'Amante de la tijera clásica sobre peine y los volúmenes naturales con caída duradera sin exceso de fijación.',
  },
  {
    id: 'dario-navarro',
    initials: 'DN',
    name: 'Darío Navarro',
    role: 'Maestro de Navaja & Barba',
    experienceYears: 10,
    specialty: 'Afeitado tradicional y diseño de barba',
    bio: 'Referente en rituales de toalla caliente, perfilado con navaja libre y tratamientos dermatológicos para barba densa.',
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-crop-fade',
    title: 'Crop Texturizado & Skin Fade',
    category: 'degradados',
    categoryLabel: 'Degradados',
    image: cutClassicFadeImg,
    barberId: 'mateo-valdivia',
    barberName: 'Mateo Valdivia',
    serviceId: 'skin-fade-precision',
    duration: 45,
    technique: 'Degradado bajo a navaja con textura superior definida y contorno frontal limpio.',
    recommendedFor: 'Rostro ovalado o cuadrado · Cabello grueso o rizado',
    featured: true,
  },
  {
    id: 'look-pompadour-taper',
    title: 'Pompadour Estructurado & Taper Bajo',
    category: 'clasicos',
    categoryLabel: 'Clásicos',
    image: cutPompadourTaperImg,
    barberId: 'julian-ortega',
    barberName: 'Julián Ortega',
    serviceId: 'corte-autor',
    duration: 45,
    technique: 'Volumen frontal trabajado con cepillo y secador, laterales en taper progresivo.',
    recommendedFor: 'Cabello liso u ondulado de densidad media',
  },
  {
    id: 'look-barba-navaja',
    title: 'Esculpido de Barba & Toalla Caliente',
    category: 'barba',
    categoryLabel: 'Barba',
    image: cutBeardSculptImg,
    barberId: 'dario-navarro',
    barberName: 'Darío Navarro',
    serviceId: 'ritual-barba-navaja',
    duration: 30,
    technique: 'Línea de pómulo marcada a navaja japonesa tras vapor de eucalipto y aceite de cedro.',
    recommendedFor: 'Barba media o completa que busca definición angular',
  },
  {
    id: 'look-tijera-raya',
    title: 'Corte Clásico a Tijera & Raya Natural',
    category: 'clasicos',
    categoryLabel: 'Clásicos',
    image: cutLongScissorImg,
    barberId: 'julian-ortega',
    barberName: 'Julián Ortega',
    serviceId: 'corte-autor',
    duration: 45,
    technique: 'Capas largas ejecutadas íntegramente a tijera con movimiento orgánico y nuca limpia.',
    recommendedFor: 'Cabello medio-largo · Acabado sobrio y versátil',
  },
];

export const TIME_SLOTS: string[] = [
  '10:00',
  '10:45',
  '11:30',
  '12:15',
  '13:00',
  '16:00',
  '16:45',
  '17:30',
  '18:15',
  '19:00',
  '19:45',
];

export interface OpenDay {
  dateStr: string;
  dayName: string;
  dayNumber: string;
  monthLabel: string;
  fullLabel: string;
}

const SPANISH_DAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const SPANISH_MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

export function getUpcomingOpenDays(count = 12): OpenDay[] {
  const days: OpenDay[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  while (days.length < count) {
    const weekday = cursor.getDay();
    // Open Tuesday (2) through Sunday (0), closed Mondays (1)
    if (weekday !== 1) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, '0');
      const day = String(cursor.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      const dayName = SPANISH_DAYS[weekday];
      const monthLabel = SPANISH_MONTHS[cursor.getMonth()];
      days.push({
        dateStr,
        dayName,
        dayNumber: day,
        monthLabel,
        fullLabel: `${dayName} ${day} ${monthLabel}`,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}
