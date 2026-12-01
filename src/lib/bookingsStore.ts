import { BARBERS, SERVICES, getUpcomingOpenDays } from '../data/barbershop';
import { buildSlotId } from './validation';

export type AppointmentStatus = 'confirmada' | 'completada' | 'cancelada';

export interface AppointmentRecord {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: number;
  barberId: string;
  barberName: string;
  date: string;
  time: string;
  slotId: string;
  notes: string;
  status: AppointmentStatus;
  source: 'web' | 'salon';
  createdAt: string;
  updatedAt: string;
}

const APPOINTMENTS_KEY = 'casa_navaja_appointments_v1';
const SEEDED_KEY = 'casa_navaja_seeded_v1';
const ADMIN_HASH_KEY = 'casa_navaja_admin_hash_v1';
const LOCAL_EVENT = 'casa-navaja:bookings-updated';
const CHANNEL_NAME = 'casa_navaja_bookings';

function buildSeedAppointments(): AppointmentRecord[] {
  const openDays = getUpcomingOpenDays(4);
  const firstDay = openDays[0]?.dateStr ?? new Date().toISOString().slice(0, 10);
  const secondDay = openDays[1]?.dateStr ?? firstDay;
  const nowIso = new Date().toISOString();

  return [
    {
      id: 'seed-appt-1',
      clientName: 'Alejandro Ruiz',
      clientPhone: '+34 622 418 905',
      clientEmail: 'alejandro.ruiz@ejemplo.es',
      serviceId: SERVICES[0].id,
      serviceName: SERVICES[0].name,
      servicePrice: SERVICES[0].price,
      serviceDuration: SERVICES[0].duration,
      barberId: BARBERS[0].id,
      barberName: BARBERS[0].name,
      date: firstDay,
      time: '11:30',
      slotId: buildSlotId(BARBERS[0].id, firstDay, '11:30'),
      notes: 'Tijera en la parte superior, contorno natural.',
      status: 'confirmada',
      source: 'salon',
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'seed-appt-2',
      clientName: 'Marcos Serrano',
      clientPhone: '+34 654 902 114',
      clientEmail: 'marcos.serrano@ejemplo.es',
      serviceId: SERVICES[2].id,
      serviceName: SERVICES[2].name,
      servicePrice: SERVICES[2].price,
      serviceDuration: SERVICES[2].duration,
      barberId: BARBERS[2].id,
      barberName: BARBERS[2].name,
      date: firstDay,
      time: '17:30',
      slotId: buildSlotId(BARBERS[2].id, firstDay, '17:30'),
      notes: 'Toalla caliente y perfilado marcado en pómulos.',
      status: 'confirmada',
      source: 'salon',
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'seed-appt-3',
      clientName: 'Javier Molina',
      clientPhone: '+34 689 310 472',
      clientEmail: 'javier.molina@ejemplo.es',
      serviceId: SERVICES[4].id,
      serviceName: SERVICES[4].name,
      servicePrice: SERVICES[4].price,
      serviceDuration: SERVICES[4].duration,
      barberId: BARBERS[1].id,
      barberName: BARBERS[1].name,
      date: secondDay,
      time: '10:45',
      slotId: buildSlotId(BARBERS[1].id, secondDay, '10:45'),
      notes: '',
      status: 'confirmada',
      source: 'salon',
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];
}

function ensureSeeded(): void {
  if (typeof window === 'undefined') return;
  try {
    if (!window.localStorage.getItem(SEEDED_KEY)) {
      const existing = window.localStorage.getItem(APPOINTMENTS_KEY);
      if (!existing) {
        window.localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(buildSeedAppointments()));
      }
      window.localStorage.setItem(SEEDED_KEY, '1');
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function loadAppointments(): AppointmentRecord[] {
  if (typeof window === 'undefined') return [];
  ensureSeeded();
  try {
    const raw = window.localStorage.getItem(APPOINTMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AppointmentRecord[]) : [];
  } catch {
    return [];
  }
}

function saveAppointments(list: AppointmentRecord[], newlyAddedId?: string): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(list));

  window.dispatchEvent(new CustomEvent(LOCAL_EVENT, { detail: { newlyAddedId } }));

  if ('BroadcastChannel' in window) {
    try {
      const channel = new BroadcastChannel(CHANNEL_NAME);
      channel.postMessage({ type: 'updated', newlyAddedId });
      channel.close();
    } catch {
      // BroadcastChannel unavailable
    }
  }
}

export function subscribeToAppointments(
  onUpdate: (appointments: AppointmentRecord[]) => void,
): () => void {
  onUpdate(loadAppointments());

  const handleRefresh = () => {
    onUpdate(loadAppointments());
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key === APPOINTMENTS_KEY) {
      handleRefresh();
    }
  };

  window.addEventListener(LOCAL_EVENT, handleRefresh);
  window.addEventListener('storage', handleStorage);

  let channel: BroadcastChannel | null = null;
  if ('BroadcastChannel' in window) {
    try {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = () => handleRefresh();
    } catch {
      channel = null;
    }
  }

  return () => {
    window.removeEventListener(LOCAL_EVENT, handleRefresh);
    window.removeEventListener('storage', handleStorage);
    if (channel) {
      channel.close();
    }
  };
}

export function getBookedTimesForDateAndBarber(
  appointments: AppointmentRecord[],
  date: string,
  barberId: string,
): Set<string> {
  const occupied = new Set<string>();
  for (const item of appointments) {
    if (item.date === date && item.barberId === barberId && item.status !== 'cancelada') {
      occupied.add(item.time);
    }
  }
  return occupied;
}

export interface CreateAppointmentInput {
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: number;
  barberId: string;
  barberName: string;
  date: string;
  time: string;
  notes: string;
  source?: 'web' | 'salon';
}

export function createAppointment(input: CreateAppointmentInput): {
  ok: true;
  appointment: AppointmentRecord;
} | {
  ok: false;
  error: string;
} {
  const current = loadAppointments();
  const slotId = buildSlotId(input.barberId, input.date, input.time);

  const conflict = current.some(
    (item) => item.slotId === slotId && item.status !== 'cancelada',
  );
  if (conflict) {
    return {
      ok: false,
      error: 'Esa hora acaba de ser reservada. Por favor elige otro horario disponible.',
    };
  }

  const nowIso = new Date().toISOString();
  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `appt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const record: AppointmentRecord = {
    id,
    clientName: input.clientName.trim(),
    clientPhone: input.clientPhone.trim(),
    clientEmail: input.clientEmail.trim(),
    serviceId: input.serviceId,
    serviceName: input.serviceName,
    servicePrice: input.servicePrice,
    serviceDuration: input.serviceDuration,
    barberId: input.barberId,
    barberName: input.barberName,
    date: input.date,
    time: input.time,
    slotId,
    notes: input.notes.trim(),
    status: 'confirmada',
    source: input.source ?? 'web',
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  saveAppointments([record, ...current], record.id);
  return { ok: true, appointment: record };
}

export function updateAppointmentStatus(
  appointmentId: string,
  nextStatus: AppointmentStatus,
): { ok: true } | { ok: false; error: string } {
  const current = loadAppointments();
  const target = current.find((item) => item.id === appointmentId);
  if (!target) {
    return { ok: false, error: 'No se encontró la cita seleccionada.' };
  }

  if (target.status === 'cancelada' && nextStatus === 'confirmada') {
    const conflict = current.some(
      (item) =>
        item.id !== appointmentId &&
        item.slotId === target.slotId &&
        item.status !== 'cancelada',
    );
    if (conflict) {
      return {
        ok: false,
        error: 'Ese horario ya fue reservado por otro cliente y no se puede reactivar.',
      };
    }
  }

  const nowIso = new Date().toISOString();
  const updated = current.map((item) =>
    item.id === appointmentId
      ? { ...item, status: nextStatus, updatedAt: nowIso }
      : item,
  );
  saveAppointments(updated);
  return { ok: true };
}

// Client-side Web Crypto SHA-256 helpers for static /admin password lock
async function sha256Hex(text: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(text);
    const buffer = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Deterministic fallback for non-secure local contexts
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fallback-${(hash >>> 0).toString(16)}`;
}

export function isAdminPasswordConfigured(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.localStorage.getItem(ADMIN_HASH_KEY));
}

export async function setupAdminPassword(password: string): Promise<void> {
  const digest = await sha256Hex(`casa-navaja:${password}`);
  window.localStorage.setItem(ADMIN_HASH_KEY, digest);
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const stored = window.localStorage.getItem(ADMIN_HASH_KEY);
  if (!stored) return false;
  const candidate = await sha256Hex(`casa-navaja:${password}`);
  return candidate === stored;
}
