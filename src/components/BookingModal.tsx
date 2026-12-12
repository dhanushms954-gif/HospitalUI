import React, { useEffect, useState } from 'react';
import { CalendarCheck2, CheckCircle2, X } from 'lucide-react';
import { CAMPUSES, DOCTORS, HEALTH_PACKAGES, SPECIALITIES } from '../data/hospitalData';
import { AppointmentRecord, BookingMode, CampusId } from '../types/hospital';

export interface BookingPrefill {
  mode: BookingMode;
  campusId?: Exclude<CampusId, 'all'>;
  specialityId?: string;
  doctorId?: string;
  packageId?: string;
  timeSlot?: string;
}

interface BookingModalProps {
  isOpen: boolean;
  prefill: BookingPrefill;
  onClose: () => void;
  onSaveAppointment: (record: AppointmentRecord) => void;
  onViewMyBookings: () => void;
}

const DEFAULT_SLOTS = ['09:30 AM', '11:00 AM', '02:00 PM', '04:00 PM'];
const CHECKUP_SLOTS = ['07:30 AM (Fasting)', '08:15 AM (Fasting)', '09:00 AM (Fasting)'];

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  prefill,
  onClose,
  onSaveAppointment,
  onViewMyBookings,
}) => {
  const [mode, setMode] = useState<BookingMode>(prefill.mode);
  const [campusId, setCampusId] = useState<Exclude<CampusId, 'all'>>(
    prefill.campusId ?? 'bengaluru'
  );
  const [specialityId, setSpecialityId] = useState<string>(
    prefill.specialityId ?? SPECIALITIES[0].id
  );
  const [doctorId, setDoctorId] = useState<string>(prefill.doctorId ?? DOCTORS[0].id);
  const [packageId, setPackageId] = useState<string>(
    prefill.packageId ?? HEALTH_PACKAGES[0].id
  );
  const [preferredDate, setPreferredDate] = useState<string>(getDefaultDate());
  const [timeSlot, setTimeSlot] = useState<string>(prefill.timeSlot ?? '11:00 AM');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState<AppointmentRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmedRecord(null);
    setErrorMsg('');
    setMode(prefill.mode);
    if (prefill.campusId) setCampusId(prefill.campusId);
    if (prefill.specialityId) setSpecialityId(prefill.specialityId);
    if (prefill.doctorId) {
      setDoctorId(prefill.doctorId);
      const doc = DOCTORS.find((d) => d.id === prefill.doctorId);
      if (doc) {
        setCampusId(doc.campusId);
        setSpecialityId(doc.specialityId);
        setTimeSlot(prefill.timeSlot ?? doc.availableSlots[0] ?? '11:00 AM');
      }
    } else if (prefill.mode === 'checkup') {
      setTimeSlot(CHECKUP_SLOTS[0]);
    } else {
      setTimeSlot(prefill.timeSlot ?? DEFAULT_SLOTS[0]);
    }
    if (prefill.packageId) setPackageId(prefill.packageId);
  }, [isOpen, prefill]);

  if (!isOpen) return null;

  const selectedDoctor = DOCTORS.find((d) => d.id === doctorId);
  const selectedPackage = HEALTH_PACKAGES.find((p) => p.id === packageId);
  const selectedSpeciality = SPECIALITIES.find((s) => s.id === specialityId);
  const selectedCampus = CAMPUSES.find((c) => c.id === campusId) ?? CAMPUSES[0];

  const availableSlots =
    mode === 'checkup'
      ? CHECKUP_SLOTS
      : selectedDoctor?.availableSlots ?? DEFAULT_SLOTS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = patientName.trim();
    const cleanedPhone = patientPhone.replace(/[\s\-+()]/g, '');
    const trimmedEmail = patientEmail.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter the patient’s full name (minimum 2 characters).');
      return;
    }
    if (!/^\d{10,15}$/.test(cleanedPhone)) {
      setErrorMsg('Please enter a valid 10-to-15 digit contact phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address for appointment confirmation.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please select a preferred appointment date.');
      return;
    }

    const refDigits = Math.floor(1000 + Math.random() * 9000);
    const record: AppointmentRecord = {
      id: `${Date.now()}-${refDigits}`,
      referenceCode: `AMR-2026-${refDigits}`,
      mode,
      campusId,
      campusName: selectedCampus.name,
      specialityName:
        mode === 'checkup' ? 'Preventive Health Lounge' : selectedSpeciality?.name,
      doctorId: mode === 'consultation' ? selectedDoctor?.id : undefined,
      doctorName: mode === 'consultation' ? selectedDoctor?.name : undefined,
      packageId: mode === 'checkup' ? selectedPackage?.id : undefined,
      packageName: mode === 'checkup' ? selectedPackage?.name : undefined,
      preferredDate,
      timeSlot,
      patientName: trimmedName,
      patientPhone: patientPhone.trim(),
      patientEmail: trimmedEmail,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    onSaveAppointment(record);
    setConfirmedRecord(record);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
    >
      <div className="bg-white border border-[#DCE3E2] rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#E2E8F0] px-6 py-4 flex items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-2.5">
            <CalendarCheck2 className="w-5 h-5 text-[#006B5E]" aria-hidden="true" />
            <h2
              id="booking-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-[#0F172A]"
            >
              {confirmedRecord
                ? 'Appointment Request Confirmed'
                : 'Schedule Care at Amrutha Hospitals'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedRecord ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-[#EDF5F3] border border-[#BFDAD4] rounded-xl p-5 flex items-start gap-3.5">
              <CheckCircle2 className="w-6 h-6 text-[#006B5E] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[#005B50] tabular-nums">
                  Confirmation Reference: {confirmedRecord.referenceCode}
                </p>
                <p className="font-display text-lg font-bold text-[#0F172A] mt-0.5">
                  Thank you, {confirmedRecord.patientName}. Your slot is reserved.
                </p>
                <p className="text-sm text-[#334155] mt-1">
                  Our patient coordination desk will verify your slot and share hospital gate reporting instructions via SMS and email ({confirmedRecord.patientEmail}).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-b border-[#E2E8F0] py-5">
              <div>
                <p className="text-xs text-[#475569]">Hospital Campus</p>
                <p className="font-semibold text-[#0F172A] mt-0.5">
                  {confirmedRecord.campusName}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#475569]">Date &amp; Reporting Slot</p>
                <p className="font-semibold text-[#0F172A] mt-0.5 tabular-nums">
                  {confirmedRecord.preferredDate} · {confirmedRecord.timeSlot}
                </p>
              </div>
              {confirmedRecord.doctorName && (
                <div>
                  <p className="text-xs text-[#475569]">Consultant</p>
                  <p className="font-semibold text-[#0F172A] mt-0.5">
                    {confirmedRecord.doctorName}
                  </p>
                </div>
              )}
              {confirmedRecord.packageName && (
                <div>
                  <p className="text-xs text-[#475569]">Health Package</p>
                  <p className="font-semibold text-[#0F172A] mt-0.5">
                    {confirmedRecord.packageName}
                  </p>
                </div>
              )}
              {confirmedRecord.specialityName && (
                <div>
                  <p className="text-xs text-[#475569]">Department</p>
                  <p className="font-semibold text-[#0F172A] mt-0.5">
                    {confirmedRecord.specialityName}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewMyBookings();
                }}
                className="px-4 py-2 text-sm font-semibold text-[#006B5E] border border-[#006B5E] hover:bg-[#EDF5F3] rounded-lg transition-colors cursor-pointer"
              >
                View My Visits
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-5">
            {/* Care Mode Tabs */}
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-2">
                Select Request Type
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F1F5F9] rounded-lg">
                {(
                  [
                    { id: 'consultation', label: 'Doctor Consult' },
                    { id: 'checkup', label: 'Health Checkup' },
                    { id: 'second_opinion', label: 'Second Opinion' },
                  ] as { id: BookingMode; label: string }[]
                ).map((item) => {
                  const active = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setMode(item.id);
                        setTimeSlot(
                          item.id === 'checkup' ? CHECKUP_SLOTS[0] : DEFAULT_SLOTS[0]
                        );
                      }}
                      className={`py-2 px-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Campus + Department / Package */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-campus"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Hospital Campus
                </label>
                <select
                  id="booking-campus"
                  value={campusId}
                  onChange={(e) =>
                    setCampusId(e.target.value as Exclude<CampusId, 'all'>)
                  }
                  className="w-full h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E]"
                >
                  {CAMPUSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.city} — {c.name.split('—')[1]?.trim() ?? c.name}
                    </option>
                  ))}
                </select>
              </div>

              {mode === 'checkup' ? (
                <div>
                  <label
                    htmlFor="booking-package"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Preventive Health Package
                  </label>
                  <select
                    id="booking-package"
                    value={packageId}
                    onChange={(e) => setPackageId(e.target.value)}
                    className="w-full h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E]"
                  >
                    {HEALTH_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.name} (₹{pkg.price.toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="booking-speciality"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Clinical Speciality
                  </label>
                  <select
                    id="booking-speciality"
                    value={specialityId}
                    onChange={(e) => setSpecialityId(e.target.value)}
                    className="w-full h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E]"
                  >
                    {SPECIALITIES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {mode === 'consultation' && (
              <div>
                <label
                  htmlFor="booking-doctor"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Preferred Consultant
                </label>
                <select
                  id="booking-doctor"
                  value={doctorId}
                  onChange={(e) => {
                    const nextDocId = e.target.value;
                    setDoctorId(nextDocId);
                    const doc = DOCTORS.find((d) => d.id === nextDocId);
                    if (doc) {
                      setCampusId(doc.campusId);
                      setSpecialityId(doc.specialityId);
                      setTimeSlot(doc.availableSlots[0] ?? DEFAULT_SLOTS[0]);
                    }
                  }}
                  className="w-full h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E]"
                >
                  {DOCTORS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} · {d.department} ({d.campusName.split('—')[0].trim()})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Date & Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-slot"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Reporting Time Slot
                </label>
                <select
                  id="booking-slot"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E] tabular-nums"
                >
                  {availableSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Patient Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E2E8F0]">
              <div>
                <label
                  htmlFor="patient-name"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Patient Full Name
                </label>
                <input
                  id="patient-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Karthik Narayanan"
                  className="w-full h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E]"
                />
              </div>

              <div>
                <label
                  htmlFor="patient-phone"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Mobile Number
                </label>
                <input
                  id="patient-phone"
                  type="tel"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="98450 12345"
                  className="w-full h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="patient-email"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="patient-email"
                  type="email"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  placeholder="patient@example.com"
                  className="w-full h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="patient-notes"
                className="block text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                Clinical Notes / Symptoms (Optional)
              </label>
              <textarea
                id="patient-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share brief symptoms, prior diagnosis, or international travel requirements..."
                className="w-full p-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#006B5E]"
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5"
              >
                {errorMsg}
              </p>
            )}

            <div className="pt-2 flex items-center justify-between gap-4">
              <p className="text-xs text-[#475569]">
                No advance payment required to reserve OPD slots.
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
