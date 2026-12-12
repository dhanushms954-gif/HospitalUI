import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Search, UserRound, X } from 'lucide-react';
import { DOCTORS, SPECIALITIES } from '../data/hospitalData';
import { CampusId, Doctor } from '../types/hospital';

interface DoctorsSectionProps {
  searchQuery: string;
  onSearchQueryChange: (val: string) => void;
  selectedCampus: CampusId;
  onSelectCampus: (campus: CampusId) => void;
  onBookDoctor: (doctor: Doctor, preferredSlot?: string) => void;
}

const CAMPUS_TABS: { id: CampusId; label: string }[] = [
  { id: 'all', label: 'All Campuses' },
  { id: 'bengaluru', label: 'Bengaluru' },
  { id: 'hyderabad', label: 'Hyderabad' },
  { id: 'chennai', label: 'Chennai' },
  { id: 'mysuru', label: 'Mysuru' },
];

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({
  searchQuery,
  onSearchQueryChange,
  selectedCampus,
  onSelectCampus,
  onBookDoctor,
}) => {
  const [selectedSpecialityId, setSelectedSpecialityId] = useState<string>('all');
  const [profileDoctor, setProfileDoctor] = useState<Doctor | null>(null);
  const [chosenSlot, setChosenSlot] = useState<string>('');
  const [brokenPortraits, setBrokenPortraits] = useState<Record<string, boolean>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesCampus = selectedCampus === 'all' || doc.campusId === selectedCampus;
    const matchesSpec =
      selectedSpecialityId === 'all' || doc.specialityId === selectedSpecialityId;
    const matchesQuery =
      !normalizedQuery ||
      doc.name.toLowerCase().includes(normalizedQuery) ||
      doc.department.toLowerCase().includes(normalizedQuery) ||
      doc.designation.toLowerCase().includes(normalizedQuery) ||
      doc.clinicalFocus.some((f) => f.toLowerCase().includes(normalizedQuery));

    return matchesCampus && matchesSpec && matchesQuery;
  });

  const handleResetFilters = () => {
    onSearchQueryChange('');
    onSelectCampus('all');
    setSelectedSpecialityId('all');
  };

  return (
    <section id="doctors" className="py-16 lg:py-20 bg-[#F6F8F8] border-b border-[#E2E8F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#006B5E] tracking-wide">
              Find a Doctor
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
              Consult Senior Medical &amp; Surgical Specialists
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mt-2 leading-relaxed">
              Filter by clinical speciality, campus location, or procedure expertise to view OPD schedules and book same-week appointments.
            </p>
          </div>

          <p className="text-xs font-medium text-[#475569] tabular-nums shrink-0">
            Showing {filteredDoctors.length} of {DOCTORS.length} featured department chairs
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="mt-8 bg-white border border-[#DCE3E2] rounded-xl p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Filter by doctor name, speciality, or procedure..."
                aria-label="Filter doctors"
                className="w-full h-10 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#64748B] bg-[#F8FAFC] border border-[#DCE3E2] rounded-lg focus:outline-none focus:border-[#006B5E]"
              />
            </div>

            <select
              value={selectedSpecialityId}
              onChange={(e) => setSelectedSpecialityId(e.target.value)}
              aria-label="Filter by clinical speciality"
              className="h-10 px-3 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#DCE3E2] rounded-lg focus:outline-none focus:border-[#006B5E] cursor-pointer sm:w-64"
            >
              <option value="all">All Clinical Departments</option>
              {SPECIALITIES.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.name}
                </option>
              ))}
            </select>
          </div>

          {/* Campus Segmented Control */}
          <div
            role="group"
            aria-label="Filter doctors by campus"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg"
          >
            {CAMPUS_TABS.map((campus) => {
              const active = selectedCampus === campus.id;
              return (
                <button
                  key={campus.id}
                  type="button"
                  onClick={() => onSelectCampus(campus.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {campus.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Doctors Grid or Empty State */}
        {filteredDoctors.length === 0 ? (
          <div className="mt-8 bg-white border border-[#DCE3E2] rounded-xl p-10 text-center">
            <UserRound className="w-10 h-10 text-[#64748B] mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              No matching consultants found
            </h3>
            <p className="text-sm text-[#475569] mt-1 max-w-md mx-auto">
              Try clearing your search term or switching to All Campuses to view our full specialist panel.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors cursor-pointer"
            >
              Reset Directory Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => {
              const showPhoto = Boolean(doctor.image) && !brokenPortraits[doctor.id];

              return (
                <article
                  key={doctor.id}
                  className="bg-white border border-[#DCE3E2] rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#006B5E]"
                >
                  <div>
                    {/* Portrait + Header */}
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#DCE3E2] bg-[#EDF3F2] shrink-0">
                        {showPhoto ? (
                          <img
                            src={doctor.image}
                            alt={doctor.name}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenPortraits((prev) => ({ ...prev, [doctor.id]: true }))
                            }
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#EDF3F2] to-[#D4E2DF]">
                            <span className="font-display text-lg font-bold text-[#005B50]">
                              {doctor.initials}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#006B5E] truncate">
                          {doctor.department}
                        </p>
                        <h3 className="font-display text-lg font-bold text-[#0F172A] leading-snug mt-0.5">
                          {doctor.name}
                        </h3>
                        <p className="text-xs text-[#475569] mt-0.5 leading-snug">
                          {doctor.designation}
                        </p>
                      </div>
                    </div>

                    {/* Unboxed Metadata */}
                    <div className="mt-4 pt-4 border-t border-[#E2E8F0] space-y-2 text-xs text-[#334155]">
                      <p className="font-medium text-[#0F172A]">{doctor.qualifications}</p>
                      <p className="text-[#475569] tabular-nums">
                        <span>{doctor.experienceYears} Years Experience</span>
                        <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">·</span>
                        <span>OPD Fee ₹{doctor.consultationFee.toLocaleString('en-IN')}</span>
                      </p>

                      <div className="flex items-center gap-1.5 text-[#475569]">
                        <MapPin className="w-3.5 h-3.5 text-[#006B5E] shrink-0" aria-hidden="true" />
                        <span className="truncate">{doctor.campusName}</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[#475569]">
                        <Clock className="w-3.5 h-3.5 text-[#006B5E] shrink-0" aria-hidden="true" />
                        <span className="tabular-nums">{doctor.opdSchedule}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileDoctor(doctor);
                        setChosenSlot(doctor.availableSlots[0] ?? '');
                      }}
                      className="text-xs font-semibold text-[#334155] hover:text-[#006B5E] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Clinical Profile
                    </button>

                    <button
                      type="button"
                      onClick={() => onBookDoctor(doctor)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Consult
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Doctor Clinical Profile Modal */}
      {profileDoctor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doctor-profile-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="bg-white border border-[#DCE3E2] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-white border-b border-[#E2E8F0] px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#006B5E]">{profileDoctor.department}</p>
                <h3
                  id="doctor-profile-title"
                  className="font-display text-xl font-bold text-[#0F172A]"
                >
                  {profileDoctor.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProfileDoctor(null)}
                aria-label="Close doctor profile"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#DCE3E2] bg-[#EDF3F2] shrink-0">
                  {profileDoctor.image && !brokenPortraits[profileDoctor.id] ? (
                    <img
                      src={profileDoctor.image}
                      alt={profileDoctor.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#EDF3F2] to-[#D4E2DF]">
                      <span className="font-display text-lg font-bold text-[#005B50]">
                        {profileDoctor.initials}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {profileDoctor.designation}
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">{profileDoctor.qualifications}</p>
                  <p className="text-xs text-[#475569] mt-1 tabular-nums">
                    {profileDoctor.experienceYears} yrs experience · Speaks{' '}
                    {profileDoctor.languages.join(', ')}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#334155] leading-relaxed">{profileDoctor.biography}</p>

              <div>
                <h4 className="font-display text-sm font-bold text-[#0F172A] mb-2">
                  Areas of Clinical Focus
                </h4>
                <ul className="space-y-1.5">
                  {profileDoctor.clinicalFocus.map((focus) => (
                    <li key={focus} className="text-sm text-[#334155] flex items-start gap-2">
                      <span className="text-[#006B5E] font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-[#0F172A] mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#006B5E]" aria-hidden="true" />
                  <span>Select Next Available OPD Slot</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {profileDoctor.availableSlots.map((slot) => {
                    const active = chosenSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setChosenSlot(slot)}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                          active
                            ? 'bg-[#006B5E] text-white border-[#006B5E]'
                            : 'bg-white text-[#0F172A] border-[#CBD5E1] hover:border-[#006B5E]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] px-6 py-4 bg-[#F8FAFC] flex items-center justify-between gap-4">
              <div className="text-xs text-[#475569] tabular-nums">
                Consultation Fee:{' '}
                <span className="font-bold text-[#0F172A]">
                  ₹{profileDoctor.consultationFee.toLocaleString('en-IN')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const doc = profileDoctor;
                  const slot = chosenSlot;
                  setProfileDoctor(null);
                  onBookDoctor(doc, slot);
                }}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors cursor-pointer"
              >
                Confirm Appointment Slot
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
