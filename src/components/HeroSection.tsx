import React, { useState } from 'react';
import { ArrowRight, Building2, CalendarCheck, Search, ShieldAlert, Stethoscope } from 'lucide-react';
import { HERO_IMAGE } from '../data/hospitalData';
import { CampusId } from '../types/hospital';

interface HeroSectionProps {
  selectedCampus: CampusId;
  onSelectCampus: (campus: CampusId) => void;
  onQuickSearch: (query: string, campus: CampusId) => void;
  onBookAppointment: () => void;
  onOpenSecondOpinion: () => void;
  onOpenCheckups: () => void;
  onOpenMyBookings: () => void;
  savedBookingsCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedCampus,
  onSelectCampus,
  onQuickSearch,
  onBookAppointment,
  onOpenSecondOpinion,
  onOpenCheckups,
  onOpenMyBookings,
  savedBookingsCount,
}) => {
  const [query, setQuery] = useState('');
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(query, selectedCampus);
  };

  return (
    <section id="top" className="bg-[#F6F8F8] border-b border-[#E2E8F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Proposition & Unified Search */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-medium text-[#475569]">
                NABH &amp; JCI Accredited Quaternary Care
                <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
                <span className="text-[#B91C1C] font-semibold">
                  24/7 Emergency Helpline: 1800-102-4488
                </span>
              </p>

              <h1 className="font-display font-bold text-[#0F172A] tracking-tight leading-[1.12] text-balance text-[clamp(2.25rem,3.6vw,3.35rem)]">
                Super Speciality Medicine Built Around Every Life.
              </h1>

              <p className="text-base sm:text-[17px] text-[#334155] leading-relaxed max-w-xl">
                Across four flagship South Indian campuses, Amrutha Super Speciality Hospital brings together sub-specialty surgical boards, robotic theatres, and round-the-clock critical care under one clinical standard.
              </p>
            </div>

            {/* Unified Care Finder (Fortis-style Search + Campus Filter) */}
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#DCE3E2] rounded-xl p-2 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1 min-w-0">
                  <Search
                    className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search doctors, specialities, or procedures..."
                    aria-label="Search doctors, specialities, or procedures"
                    className="w-full h-11 pl-10 pr-3 text-sm text-[#0F172A] placeholder:text-[#64748B] bg-transparent rounded-lg focus:outline-none focus:bg-[#F8FAFC]"
                  />
                </div>

                <div className="sm:w-44 border-t sm:border-t-0 sm:border-l border-[#E2E8F0] pt-2 sm:pt-0 sm:pl-2">
                  <select
                    value={selectedCampus}
                    onChange={(e) => onSelectCampus(e.target.value as CampusId)}
                    aria-label="Filter by hospital campus"
                    className="w-full h-11 px-2.5 text-sm font-medium text-[#0F172A] bg-transparent rounded-lg focus:outline-none cursor-pointer"
                  >
                    <option value="all">All Campuses</option>
                    <option value="bengaluru">Bengaluru</option>
                    <option value="hyderabad">Hyderabad</option>
                    <option value="chennai">Chennai</option>
                    <option value="mysuru">Mysuru</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="h-11 px-5 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B5E]"
                >
                  Find Care
                </button>
              </div>
            </form>

            {/* Quick Patient Pathway Controls */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={onBookAppointment}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white border border-[#DCE3E2] hover:border-[#006B5E] rounded-lg text-left transition-colors duration-150 cursor-pointer group"
              >
                <span className="text-xs font-semibold text-[#0F172A] group-hover:text-[#006B5E] whitespace-nowrap truncate">
                  Book Consult
                </span>
                <CalendarCheck className="w-4 h-4 text-[#006B5E] shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenCheckups}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white border border-[#DCE3E2] hover:border-[#006B5E] rounded-lg text-left transition-colors duration-150 cursor-pointer group"
              >
                <span className="text-xs font-semibold text-[#0F172A] group-hover:text-[#006B5E] whitespace-nowrap truncate">
                  Health Checkups
                </span>
                <Stethoscope className="w-4 h-4 text-[#006B5E] shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenSecondOpinion}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white border border-[#DCE3E2] hover:border-[#006B5E] rounded-lg text-left transition-colors duration-150 cursor-pointer group"
              >
                <span className="text-xs font-semibold text-[#0F172A] group-hover:text-[#006B5E] whitespace-nowrap truncate">
                  Second Opinion
                </span>
                <ShieldAlert className="w-4 h-4 text-[#006B5E] shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenMyBookings}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white border border-[#DCE3E2] hover:border-[#006B5E] rounded-lg text-left transition-colors duration-150 cursor-pointer group"
              >
                <span className="text-xs font-semibold text-[#0F172A] group-hover:text-[#006B5E] whitespace-nowrap truncate tabular-nums">
                  My Visits ({savedBookingsCount})
                </span>
                <ArrowRight className="w-4 h-4 text-[#006B5E] shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: 16:9 Architectural Campus Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:h-full rounded-2xl overflow-hidden border border-[#DCE3E2] bg-[#E6ECEB]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Amrutha Super Speciality Hospital glass atrium and landscaped healing gardens"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EDF3F2] to-[#DCE7E5]">
                  <Building2 className="w-12 h-12 text-[#006B5E] mb-3" />
                  <p className="font-display text-lg font-semibold text-[#0F172A]">
                    Amrutha Super Speciality Medical City
                  </p>
                  <p className="text-sm text-[#475569] mt-1">
                    Bengaluru · Hyderabad · Chennai · Mysuru
                  </p>
                </div>
              )}

              {/* Measured scrim caption strip at bottom */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-white/85">
                  Bannerghatta Medical City · Bengaluru Flagship
                </p>
                <p className="font-display text-base sm:text-lg font-semibold text-white mt-0.5">
                  480-Bed Quaternary Campus with Hybrid Robotic &amp; Cardiac Suites
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Clinical Metrics Row Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#DCE3E2] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#006B5E] tabular-nums">
              32+
            </p>
            <p className="text-sm font-semibold text-[#0F172A] mt-1">
              Centres of Excellence
            </p>
            <p className="text-xs text-[#475569] mt-0.5">
              Sub-specialty medical &amp; surgical boards
            </p>
          </div>

          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#006B5E] tabular-nums">
              450+
            </p>
            <p className="text-sm font-semibold text-[#0F172A] mt-1">
              Senior Consultants
            </p>
            <p className="text-xs text-[#475569] mt-0.5">
              Full-time fellowship-trained specialists
            </p>
          </div>

          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#006B5E] tabular-nums">
              1,240
            </p>
            <p className="text-sm font-semibold text-[#0F172A] mt-1">
              Critical Care &amp; Inpatient Beds
            </p>
            <p className="text-xs text-[#475569] mt-0.5">
              377 dedicated ICU, NICU &amp; transplant beds
            </p>
          </div>

          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#006B5E] tabular-nums">
              &lt; 38 min
            </p>
            <p className="text-sm font-semibold text-[#0F172A] mt-1">
              Door-to-Balloon Benchmark
            </p>
            <p className="text-xs text-[#475569] mt-0.5">
              24/7 acute coronary &amp; stroke intervention
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
