import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AlertCircle, Calendar, Check, Clock, MapPin, Scissors } from 'lucide-react';
import {
  BARBERS,
  SERVICES,
  TIME_SLOTS,
  getUpcomingOpenDays,
} from '../data/barbershop';
import {
  AppointmentRecord,
  createAppointment,
  getBookedTimesForDateAndBarber,
  subscribeToAppointments,
} from '../lib/bookingsStore';
import { VALIDATION_LIMITS, validateBookingInput } from '../lib/validation';

interface BookingSectionProps {
  selectedServiceId: string;
  selectedBarberId: string;
  onChangeServiceId: (id: string) => void;
  onChangeBarberId: (id: string) => void;
}

interface ConfirmedReceipt {
  id: string;
  serviceName: string;
  barberName: string;
  dateLabel: string;
  time: string;
  price: number;
}

export function BookingSection({
  selectedServiceId,
  selectedBarberId,
  onChangeServiceId,
  onChangeBarberId,
}: BookingSectionProps) {
  const openDays = useMemo(() => getUpcomingOpenDays(12), []);

  const [selectedDate, setSelectedDate] = useState<string>(openDays[0]?.dateStr || '');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);

  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [formError, setFormError] = useState<string>('');
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);

  useEffect(() => {
    return subscribeToAppointments((nextList) => {
      setAppointments(nextList);
    });
  }, []);

  const bookedTimes = useMemo(
    () => getBookedTimesForDateAndBarber(appointments, selectedDate, selectedBarberId),
    [appointments, selectedDate, selectedBarberId],
  );

  useEffect(() => {
    setSelectedTime((current) => (bookedTimes.has(current) ? '' : current));
  }, [bookedTimes]);

  const activeService = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0],
    [selectedServiceId],
  );

  const activeBarber = useMemo(
    () => BARBERS.find((b) => b.id === selectedBarberId) ?? BARBERS[0],
    [selectedBarberId],
  );

  const activeDay = useMemo(
    () => openDays.find((d) => d.dateStr === selectedDate) ?? openDays[0],
    [openDays, selectedDate],
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError('');

    if (!selectedTime) {
      setFormError('Selecciona un horario disponible antes de confirmar.');
      return;
    }

    if (bookedTimes.has(selectedTime)) {
      setFormError('Esa hora ya está ocupada. Por favor elige otro horario.');
      return;
    }

    const validationError = validateBookingInput({
      clientName,
      clientPhone,
      clientEmail,
      notes,
      serviceId: activeService.id,
      barberId: activeBarber.id,
      date: selectedDate,
      time: selectedTime,
    });

    if (validationError) {
      setFormError(validationError);
      return;
    }

    const result = createAppointment({
      clientName,
      clientPhone,
      clientEmail,
      serviceId: activeService.id,
      serviceName: activeService.name,
      servicePrice: activeService.price,
      serviceDuration: activeService.duration,
      barberId: activeBarber.id,
      barberName: activeBarber.name,
      date: selectedDate,
      time: selectedTime,
      notes,
      source: 'web',
    });

    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    setReceipt({
      id: result.appointment.id,
      serviceName: activeService.name,
      barberName: activeBarber.name,
      dateLabel: activeDay?.fullLabel ?? selectedDate,
      time: selectedTime,
      price: activeService.price,
    });
    setSelectedTime('');
    setNotes('');
  };

  return (
    <section id="reservar" className="py-16 lg:py-24 border-b border-stone-200 bg-[#F4F1EA]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-sm text-[#8C5E23] font-medium mb-2">Reserva de Citas Online</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#171614] mb-3"
            style={{ textWrap: 'balance' }}
          >
            Agenda tu sillón en tiempo real.
          </h2>
          <p className="text-base text-stone-600 leading-relaxed">
            Consulta la disponibilidad de cada barbero, elige tu horario y confirma tu cita al
            instante sin necesidad de registro previo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Interactive Booking Configurator */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 space-y-8"
          >
            {receipt && (
              <div
                role="status"
                className="p-6 rounded-xl bg-[#EFECE6] border border-[#8C5E23]/40 space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-[#171614]">
                    <Check className="w-5 h-5 text-[#8C5E23] shrink-0" />
                    <h3 className="font-display text-2xl font-semibold">
                      Cita confirmada con éxito
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="text-xs text-stone-600 underline hover:text-[#171614]"
                  >
                    Nueva reserva
                  </button>
                </div>

                <p className="text-sm text-stone-700">
                  Te esperamos el <span className="font-medium">{receipt.dateLabel}</span> a las{' '}
                  <span className="font-mono font-medium tabular-nums">{receipt.time}</span> con{' '}
                  <span className="font-medium">{receipt.barberName}</span> para tu{' '}
                  <span className="font-medium">{receipt.serviceName}</span>.
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-300/70 text-xs text-stone-600">
                  <span className="font-mono tabular-nums">
                    Referencia: {receipt.id.slice(0, 8).toUpperCase()} · {receipt.price} €
                  </span>
                  <a
                    href="#mis-citas"
                    className="font-medium text-[#171614] underline underline-offset-4 hover:text-[#8C5E23]"
                  >
                    Ver o gestionar en Mis Citas
                  </a>
                </div>
              </div>
            )}

            {/* Step 1: Service */}
            <div className="space-y-3">
              <label
                htmlFor="booking-service"
                className="block text-sm font-medium text-[#171614]"
              >
                01. Elige el servicio
              </label>
              <select
                id="booking-service"
                value={activeService.id}
                onChange={(e) => onChangeServiceId(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-stone-300 rounded-lg text-[#171614] focus:outline-none focus:ring-2 focus:ring-[#8C5E23]"
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} — {service.duration} min · {service.price} €
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Barber */}
            <div className="space-y-3">
              <span className="block text-sm font-medium text-[#171614]">
                02. Selecciona tu barbero
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {BARBERS.map((barber) => {
                  const isActive = barber.id === activeBarber.id;
                  return (
                    <button
                      key={barber.id}
                      type="button"
                      onClick={() => onChangeBarberId(barber.id)}
                      className={`p-3.5 text-left rounded-xl border transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#171614] text-[#FAF9F6] border-[#171614]'
                          : 'bg-[#FAF9F6] text-[#171614] border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <p className="text-sm font-medium">{barber.name}</p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isActive ? 'text-stone-300' : 'text-stone-500'
                        }`}
                      >
                        {barber.role.split('&')[0].trim()}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Date & Time */}
            <div className="space-y-5">
              <div className="space-y-3">
                <span className="block text-sm font-medium text-[#171614]">
                  03. Fecha disponible (Lunes cerrado)
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {openDays.map((day) => {
                    const isSelected = day.dateStr === selectedDate;
                    return (
                      <button
                        key={day.dateStr}
                        type="button"
                        onClick={() => setSelectedDate(day.dateStr)}
                        className={`py-2.5 px-2 rounded-lg border text-center transition-colors duration-150 ${
                          isSelected
                            ? 'bg-[#171614] text-[#FAF9F6] border-[#171614]'
                            : 'bg-[#FAF9F6] text-[#171614] border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <span
                          className={`block text-[11px] ${
                            isSelected ? 'text-stone-300' : 'text-stone-500'
                          }`}
                        >
                          {day.dayName}
                        </span>
                        <span className="block font-mono text-sm font-medium tabular-nums">
                          {day.dayNumber} {day.monthLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <span className="block text-sm font-medium text-[#171614]">
                  04. Horario con {activeBarber.name.split(' ')[0]}
                </span>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const isBooked = bookedTimes.has(slot);
                    const isSelected = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isBooked}
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 px-2 rounded-lg border text-center transition-colors duration-150 ${
                          isBooked
                            ? 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed'
                            : isSelected
                              ? 'bg-[#8C5E23] text-white border-[#8C5E23]'
                              : 'bg-[#FAF9F6] text-[#171614] border-stone-300 hover:border-[#171614]'
                        }`}
                      >
                        <span className="block font-mono text-sm font-medium tabular-nums">
                          {slot}
                        </span>
                        <span className="block text-[10px]">
                          {isBooked ? 'Ocupado' : 'Libre'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 4: Client Details */}
            <div className="pt-6 border-t border-stone-200 space-y-5">
              <span className="block text-sm font-medium text-[#171614]">
                05. Tus datos y confirmación
              </span>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="client-name" className="block text-xs text-stone-600 mb-1.5">
                      Nombre completo
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      minLength={VALIDATION_LIMITS.NAME_MIN_LENGTH}
                      maxLength={VALIDATION_LIMITS.NAME_MAX_LENGTH}
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Ej. Carlos Mendoza"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 rounded-lg text-[#171614] focus:outline-none focus:ring-2 focus:ring-[#8C5E23]"
                    />
                  </div>

                  <div>
                    <label htmlFor="client-phone" className="block text-xs text-stone-600 mb-1.5">
                      Teléfono de contacto
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      minLength={VALIDATION_LIMITS.PHONE_MIN_LENGTH}
                      maxLength={VALIDATION_LIMITS.PHONE_MAX_LENGTH}
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+34 612 345 678"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 rounded-lg text-[#171614] font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8C5E23]"
                    />
                  </div>

                  <div>
                    <label htmlFor="client-email" className="block text-xs text-stone-600 mb-1.5">
                      Correo electrónico
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      minLength={VALIDATION_LIMITS.EMAIL_MIN_LENGTH}
                      maxLength={VALIDATION_LIMITS.EMAIL_MAX_LENGTH}
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="carlos@ejemplo.es"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 rounded-lg text-[#171614] focus:outline-none focus:ring-2 focus:ring-[#8C5E23]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="client-notes" className="block text-xs text-stone-600">
                      Preferencias del corte o barba (opcional)
                    </label>
                    <span className="font-mono text-[11px] text-stone-500 tabular-nums">
                      {notes.length}/{VALIDATION_LIMITS.NOTES_MAX_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="client-notes"
                    rows={2}
                    maxLength={VALIDATION_LIMITS.NOTES_MAX_LENGTH}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Degradado bajo sin tocar demasiado la parte superior."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 rounded-lg text-[#171614] focus:outline-none focus:ring-2 focus:ring-[#8C5E23]"
                  />
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-stone-500">
                  Sin cargos online · Pagas directamente en el salón
                </p>

                <button
                  type="submit"
                  className="px-6 py-3.5 text-sm font-medium bg-[#171614] text-[#FAF9F6] rounded-lg hover:bg-[#8C5E23] transition-colors duration-150 whitespace-nowrap"
                >
                  Confirmar Reserva
                </button>
              </div>
            </div>
          </form>

          {/* Right Sticky Reservation Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#171614] text-[#FAF9F6] rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs text-[#C59B5F] mb-1">Resumen de tu Cita</p>
              <h3 className="font-display text-2xl font-semibold">Casa Navaja · Salamanca</h3>
            </div>

            <dl className="space-y-4 text-sm border-t border-b border-stone-800 py-5">
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-stone-400">
                  <Scissors className="w-4 h-4 text-[#C59B5F]" />
                  <span>Servicio</span>
                </dt>
                <dd className="text-right font-medium text-white">{activeService.name}</dd>
              </div>

              <div className="flex items-start justify-between gap-3">
                <dt className="text-stone-400">Barbero</dt>
                <dd className="text-right font-medium text-white">{activeBarber.name}</dd>
              </div>

              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-stone-400">
                  <Calendar className="w-4 h-4 text-[#C59B5F]" />
                  <span>Fecha</span>
                </dt>
                <dd className="text-right font-mono tabular-nums text-white">
                  {activeDay?.fullLabel}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-stone-400">
                  <Clock className="w-4 h-4 text-[#C59B5F]" />
                  <span>Hora</span>
                </dt>
                <dd className="text-right font-mono tabular-nums text-white">
                  {selectedTime || 'Por seleccionar'} · {activeService.duration} min
                </dd>
              </div>
            </dl>

            <div className="flex items-baseline justify-between">
              <span className="text-sm text-stone-300">Total en salón</span>
              <span className="font-mono text-2xl font-medium text-white tabular-nums">
                {activeService.price} €
              </span>
            </div>

            <div className="pt-4 border-t border-stone-800 space-y-2 text-xs text-stone-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C59B5F] shrink-0 mt-0.5" />
                <span>Calle de Velázquez 48, 28001 Madrid</span>
              </p>
              <p>Te recomendamos llegar 5 minutos antes para elegir tu bebida de cortesía.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
