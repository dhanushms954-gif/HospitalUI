import React, { useState } from 'react';
import { Globe, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CAMPUSES } from '../data/hospitalData';
import { CampusId } from '../types/hospital';

interface CampusesSectionProps {
  onBookAtCampus: (campusId: Exclude<CampusId, 'all'>) => void;
  onOpenInternationalDesk: () => void;
}

export const CampusesSection: React.FC<CampusesSectionProps> = ({
  onBookAtCampus,
  onOpenInternationalDesk,
}) => {
  const [activeCampusId, setActiveCampusId] =
    useState<Exclude<CampusId, 'all'>>('bengaluru');

  const activeCampus =
    CAMPUSES.find((c) => c.id === activeCampusId) ?? CAMPUSES[0];

  return (
    <section id="campuses" className="py-16 lg:py-20 bg-[#F6F8F8] border-b border-[#E2E8F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Cols: Interactive Campus Network */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#006B5E] tracking-wide">
              Hospital Network
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
              Four Accredited Quaternary Campuses
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mt-2 leading-relaxed">
              Select a hospital campus to inspect critical care capacity, emergency helplines, and flagship clinical facilities.
            </p>

            {/* Campus Selector Tabs */}
            <div
              role="tablist"
              aria-label="Select Amrutha Hospital campus"
              className="mt-6 flex flex-wrap gap-1.5 p-1 bg-[#E2E8F0]/70 rounded-lg w-fit"
            >
              {CAMPUSES.map((campus) => {
                const active = campus.id === activeCampus.id;
                return (
                  <button
                    key={campus.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCampusId(campus.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {campus.city}
                  </button>
                );
              })}
            </div>

            {/* Active Campus Details Panel */}
            <div className="mt-6 bg-white border border-[#DCE3E2] rounded-xl p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-medium text-[#006B5E]">
                    {activeCampus.accreditations}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] mt-1">
                    {activeCampus.name}
                  </h3>
                  <p className="text-sm text-[#475569] mt-1.5 flex items-start gap-1.5">
                    <MapPin className="w-4 h-4 text-[#006B5E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{activeCampus.address}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookAtCampus(activeCampus.id)}
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
                >
                  Book at {activeCampus.city}
                </button>
              </div>

              {/* Capacity Figures */}
              <div className="grid grid-cols-3 gap-4 py-5 border-b border-[#E2E8F0]">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">
                    {activeCampus.beds}
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">Total Beds</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">
                    {activeCampus.icuBeds}
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">ICU &amp; HDU Beds</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">
                    {activeCampus.operatingTheatres}
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">Modular Theatres</p>
                </div>
              </div>

              {/* Facilities & Direct Phones */}
              <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display text-xs font-bold text-[#0F172A] mb-2.5">
                    Key Campus Capabilities
                  </h4>
                  <ul className="space-y-2">
                    {activeCampus.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-xs sm:text-sm text-[#334155] flex items-start gap-2"
                      >
                        <span className="text-[#006B5E] font-bold" aria-hidden="true">
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-display text-xs font-bold text-[#0F172A]">
                    24/7 Direct Campus Desks
                  </h4>
                  <div className="text-sm text-[#334155] space-y-2">
                    <p className="flex items-center gap-2 tabular-nums">
                      <Phone className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                      <span>
                        Emergency:{' '}
                        <strong className="text-[#B91C1C]">
                          {activeCampus.emergencyPhone}
                        </strong>
                      </span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Phone className="w-4 h-4 text-[#006B5E]" aria-hidden="true" />
                      <span>
                        OPD Appointments:{' '}
                        <strong className="text-[#0F172A]">{activeCampus.opdPhone}</strong>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: International Patient Services & Insurance Desk */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#004D43] text-white rounded-xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-white/85 text-xs font-semibold">
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>International Patient Services</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-white mt-3 leading-snug text-balance">
                End-to-End Care Coordination for Overseas Patients
              </h3>

              <p className="text-sm text-white/85 mt-3 leading-relaxed">
                Patients from over 38 countries travel to Amrutha Flagship Medical City for complex cardiac surgery, organ transplantation, and oncology protocols.
              </p>

              <ul className="mt-5 pt-5 border-t border-white/15 space-y-2.5 text-sm text-white/95">
                <li>· 48-hour treatment plan &amp; cost estimate prior to travel</li>
                <li>· Medical visa invitation letters &amp; FRRO assistance</li>
                <li>· Complimentary airport ambulance or chauffeured pickup</li>
                <li>· Dedicated Arabic, Bengali, French &amp; Swahili interpreters</li>
              </ul>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onOpenInternationalDesk}
                  className="w-full py-2.5 px-4 text-sm font-semibold text-[#004D43] bg-white hover:bg-[#F1F5F9] rounded-lg transition-colors cursor-pointer"
                >
                  Request Pre-Travel Medical Opinion
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#DCE3E2] rounded-xl p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#006B5E]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Cashless Insurance &amp; Corporate Empanelment</span>
              </div>
              <p className="text-sm text-[#334155] mt-2 leading-relaxed">
                Direct cashless pre-authorization with 42+ national TPAs, CGHS, ECHS, and major international travel health insurers across all four campuses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
