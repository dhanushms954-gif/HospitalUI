import React from 'react';
import { Calendar, Trash2, X } from 'lucide-react';
import { AppointmentRecord } from '../types/hospital';

interface MyBookingsDrawerProps {
  isOpen: boolean;
  appointments: AppointmentRecord[];
  onClose: () => void;
  onCancelAppointment: (id: string) => void;
  onBookNew: () => void;
}

const MODE_LABELS: Record<AppointmentRecord['mode'], string> = {
  consultation: 'Doctor Consultation',
  checkup: 'Preventive Health Checkup',
  second_opinion: 'Second Opinion Review',
};

export const MyBookingsDrawer: React.FC<MyBookingsDrawerProps> = ({
  isOpen,
  appointments,
  onClose,
  onCancelAppointment,
  onBookNew,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-visits-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col border-l border-[#DCE3E2] shadow-2xl">
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
          <div>
            <h2
              id="my-visits-title"
              className="font-display text-lg font-bold text-[#0F172A]"
            >
              My Scheduled Visits
            </h2>
            <p className="text-xs text-[#475569] tabular-nums">
              {appointments.length}{' '}
              {appointments.length === 1 ? 'reserved visit' : 'reserved visits'} on this device
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scheduled visits drawer"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-14 px-4">
              <Calendar className="w-10 h-10 text-[#94A3B8] mx-auto mb-3" />
              <p className="font-display text-base font-bold text-[#0F172A]">
                No upcoming appointments yet
              </p>
              <p className="text-sm text-[#475569] mt-1">
                Book a specialist consultation, preventive health checkup, or second opinion review to manage it here.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookNew();
                }}
                className="mt-5 px-4 py-2 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors cursor-pointer"
              >
                Schedule an Appointment
              </button>
            </div>
          ) : (
            appointments.map((appt) => (
              <div
                key={appt.id}
                className="bg-[#F8FAFC] border border-[#DCE3E2] rounded-xl p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#006B5E] tabular-nums">
                      {appt.referenceCode} · {MODE_LABELS[appt.mode]}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#0F172A] mt-0.5">
                      {appt.doctorName ?? appt.packageName ?? appt.specialityName}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onCancelAppointment(appt.id)}
                    aria-label={`Cancel appointment ${appt.referenceCode}`}
                    className="p-1.5 text-[#64748B] hover:text-[#B91C1C] rounded-md hover:bg-white transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-xs text-[#334155] space-y-1 pt-2 border-t border-[#E2E8F0]">
                  <p>
                    <span className="text-[#475569]">Patient:</span>{' '}
                    <span className="font-semibold">{appt.patientName}</span>
                  </p>
                  <p className="tabular-nums">
                    <span className="text-[#475569]">Slot:</span>{' '}
                    <span className="font-semibold">
                      {appt.preferredDate} · {appt.timeSlot}
                    </span>
                  </p>
                  <p>
                    <span className="text-[#475569]">Campus:</span> {appt.campusName}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {appointments.length > 0 && (
          <div className="p-4 border-t border-[#E2E8F0] bg-[#F8FAFC]">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookNew();
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors cursor-pointer"
            >
              Book Another Appointment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
