import { useEffect, useMemo, useState } from 'react';
import { Calendar, X } from 'lucide-react';
import {
  AppointmentRecord,
  AppointmentStatus,
  subscribeToAppointments,
  updateAppointmentStatus,
} from '../lib/bookingsStore';

const STATUS_LABELS: Record<AppointmentStatus, string> = {
  confirmada: 'Confirmada',
  completada: 'Completada',
  cancelada: 'Cancelada',
};

export function AppointmentsPanel() {
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [actionError, setActionError] = useState<string>('');

  useEffect(() => {
    return subscribeToAppointments((all) => {
      setAppointments(all);
    });
  }, []);

  const myAppointments = useMemo(() => {
    return appointments
      .filter((item) => item.source === 'web')
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  }, [appointments]);

  const handleCancel = (appt: AppointmentRecord) => {
    setActionError('');
    const result = updateAppointmentStatus(appt.id, 'cancelada');
    if (!result.ok) {
      setActionError(result.error);
    }
  };

  return (
    <section id="mis-citas" className="py-16 lg:py-24 bg-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm text-[#8C5E23] font-medium mb-2">Gestión de Reservas</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#171614]">
              Tus próximas citas
            </h2>
          </div>
          <p className="text-xs text-stone-500">
            Guardadas localmente en este navegador · Cancelación directa sin coste
          </p>
        </div>

        {myAppointments.length === 0 ? (
          <div className="p-8 sm:p-10 rounded-2xl border border-stone-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Calendar className="w-5 h-5 text-[#8C5E23] shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#171614]">
                  Aún no tienes citas registradas
                </h3>
                <p className="text-sm text-stone-600 mt-1">
                  Cuando confirmes una reserva arriba, aparecerá aquí al instante para que puedas
                  revisarla o cancelarla cuando quieras.
                </p>
              </div>
            </div>
            <a
              href="#reservar"
              className="px-5 py-2.5 text-sm font-medium bg-[#171614] text-[#FAF9F6] rounded-lg hover:bg-[#8C5E23] transition-colors whitespace-nowrap shrink-0 text-center"
            >
              Reservar ahora
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {actionError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
                {actionError}
              </p>
            )}

            <div className="divide-y divide-stone-200 border border-stone-200 rounded-2xl bg-white overflow-hidden">
              {myAppointments.map((appt) => {
                const isConfirmed = appt.status === 'confirmada';
                return (
                  <div
                    key={appt.id}
                    className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span className="font-mono font-medium text-[#171614] tabular-nums">
                          {appt.date} · {appt.time}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            appt.status === 'confirmada'
                              ? 'text-[#8C5E23] font-medium'
                              : appt.status === 'completada'
                                ? 'text-emerald-700 font-medium'
                                : 'text-stone-500'
                          }
                        >
                          Estado: {STATUS_LABELS[appt.status]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{appt.servicePrice} €</span>
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#171614]">
                        {appt.serviceName}
                      </h3>

                      <p className="text-sm text-stone-600">
                        Con <span className="font-medium text-[#171614]">{appt.barberName}</span> ·
                        Titular: <span className="font-medium">{appt.clientName}</span>
                      </p>

                      {appt.notes && (
                        <p className="text-xs text-stone-500 pt-1">Nota: {appt.notes}</p>
                      )}
                    </div>

                    {isConfirmed && (
                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCancel(appt)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-stone-700 bg-[#FAF9F6] border border-stone-300 rounded-lg hover:border-red-700 hover:text-red-800 transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Cancelar cita</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
