// Synchronized validation constants matching firebase-blueprint.json & firestore.rules

export const VALIDATION_LIMITS = {
  ID_MAX_LENGTH: 128,
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 80,
  PHONE_MIN_LENGTH: 6,
  PHONE_MAX_LENGTH: 24,
  PHONE_PATTERN: /^[0-9+\-() ]+$/,
  EMAIL_MIN_LENGTH: 5,
  EMAIL_MAX_LENGTH: 120,
  DATE_PATTERN: /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/,
  TIME_PATTERN: /^[0-9]{2}:[0-9]{2}$/,
  NOTES_MAX_LENGTH: 300,
} as const;

export function buildSlotId(barberId: string, date: string, time: string): string {
  const compactTime = time.replace(':', '');
  return `${barberId}_${date}_${compactTime}`;
}

export interface BookingInput {
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  notes: string;
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
}

export function validateBookingInput(input: BookingInput): string | null {
  const name = input.clientName.trim();
  if (name.length < VALIDATION_LIMITS.NAME_MIN_LENGTH || name.length > VALIDATION_LIMITS.NAME_MAX_LENGTH) {
    return `El nombre debe tener entre ${VALIDATION_LIMITS.NAME_MIN_LENGTH} y ${VALIDATION_LIMITS.NAME_MAX_LENGTH} caracteres.`;
  }

  const phone = input.clientPhone.trim();
  if (
    phone.length < VALIDATION_LIMITS.PHONE_MIN_LENGTH ||
    phone.length > VALIDATION_LIMITS.PHONE_MAX_LENGTH ||
    !VALIDATION_LIMITS.PHONE_PATTERN.test(phone)
  ) {
    return 'Introduce un teléfono válido (solo números, espacios, +, - o paréntesis).';
  }

  const email = input.clientEmail.trim();
  if (
    email.length < VALIDATION_LIMITS.EMAIL_MIN_LENGTH ||
    email.length > VALIDATION_LIMITS.EMAIL_MAX_LENGTH ||
    !email.includes('@')
  ) {
    return 'Se requiere un correo electrónico válido.';
  }

  if (!VALIDATION_LIMITS.ID_PATTERN.test(input.serviceId)) {
    return 'Selecciona un servicio válido.';
  }

  if (!VALIDATION_LIMITS.ID_PATTERN.test(input.barberId)) {
    return 'Selecciona un barbero válido.';
  }

  if (!VALIDATION_LIMITS.DATE_PATTERN.test(input.date)) {
    return 'Selecciona una fecha válida.';
  }

  if (!VALIDATION_LIMITS.TIME_PATTERN.test(input.time)) {
    return 'Selecciona una hora disponible.';
  }

  if (input.notes.trim().length > VALIDATION_LIMITS.NOTES_MAX_LENGTH) {
    return `Las notas no pueden superar los ${VALIDATION_LIMITS.NOTES_MAX_LENGTH} caracteres.`;
  }

  return null;
}
