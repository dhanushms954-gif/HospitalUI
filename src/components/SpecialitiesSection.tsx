import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, HeartPulse, X } from 'lucide-react';
import { DOCTORS, SPECIALITIES } from '../data/hospitalData';
import { Speciality, SpecialityCategory } from '../types/hospital';

interface SpecialitiesSectionProps {
  onBookSpeciality: (speciality: Speciality) => void;
}

const CATEGORIES: SpecialityCategory[] = [
  'All',
  'Cardiac & Vascular',
  'Neuro & Spine',
  'Oncology & Transplants',
  'Orthopaedics & Robotics',
  'Organ & Critical Care',
];

export const SpecialitiesSection: React.FC<SpecialitiesSectionProps> = ({
  onBookSpeciality,
}) => {
  const [activeCategory, setActiveCategory] = useState<SpecialityCategory>('All');
  const [selectedSpeciality, setSelectedSpeciality] = useState<Speciality | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredSpecialities =
    activeCategory === 'All'
      ? SPECIALITIES
      : SPECIALITIES.filter((item) => item.category === activeCategory);

  const leadDoctor = selectedSpeciality
    ? DOCTORS.find((d) => d.id === selectedSpeciality.leadDoctorId)
    : undefined;

  return (
    <section id="specialities" className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E8F0]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#006B5E] tracking-wide">
              Centres of Excellence
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
              Dedicated Clinical Institutes Led by Sub-Specialty Boards
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mt-2 leading-relaxed">
              Every complex diagnosis is evaluated collaboratively across surgery, interventional radiology, medical therapy, and intensive rehabilitation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter centres of excellence by clinical area"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg self-start lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSpecialities.map((speciality) => {
            const hasPhoto = Boolean(speciality.image) && !brokenImages[speciality.id];
            const isMarquee = Boolean(speciality.image);

            return (
              <article
                key={speciality.id}
                className={`flex flex-col justify-between bg-[#F8FAFC] border border-[#DCE3E2] rounded-xl overflow-hidden transition-colors duration-150 hover:border-[#006B5E] ${
                  isMarquee && activeCategory === 'All' ? 'lg:col-span-1' : ''
                }`}
              >
                <div>
                  {isMarquee && (
                    <div className="aspect-[4/3] w-full bg-[#E6ECEB] overflow-hidden border-b border-[#DCE3E2]">
                      {hasPhoto ? (
                        <img
                          src={speciality.image}
                          alt={speciality.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [speciality.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EDF3F2] to-[#DCE7E5]">
                          <HeartPulse className="w-10 h-10 text-[#006B5E] mb-2" />
                          <span className="font-display text-sm font-semibold text-[#0F172A]">
                            {speciality.name}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-6">
                    {/* Unboxed metadata line */}
                    <p className="text-xs font-medium text-[#475569] tabular-nums">
                      <span>{speciality.code}. {speciality.category}</span>
                      <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">·</span>
                      <span>{speciality.annualProcedures}</span>
                    </p>

                    <h3 className="font-display text-lg font-bold text-[#0F172A] mt-2 leading-snug">
                      {speciality.name}
                    </h3>

                    <p className="text-sm text-[#334155] mt-2.5 leading-relaxed">
                      {speciality.shortDescription}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-[#E2E8F0] space-y-1.5">
                      {speciality.treatments.slice(0, 3).map((proc) => (
                        <li
                          key={proc}
                          className="text-xs text-[#334155] leading-relaxed flex items-start gap-2"
                        >
                          <span className="text-[#006B5E] font-semibold mt-0.5" aria-hidden="true">
                            —
                          </span>
                          <span>{proc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedSpeciality(speciality)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006B5E] hover:text-[#004D43] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Treatments</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookSpeciality(speciality)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#006B5E] hover:text-[#006B5E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Consult
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Speciality Clinical Overview Modal */}
      {selectedSpeciality && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="speciality-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="bg-white border border-[#DCE3E2] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-white border-b border-[#E2E8F0] px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#006B5E]">
                  {selectedSpeciality.code}. {selectedSpeciality.category}
                </p>
                <h3
                  id="speciality-modal-title"
                  className="font-display text-xl font-bold text-[#0F172A]"
                >
                  {selectedSpeciality.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSpeciality(null)}
                aria-label="Close speciality details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                {selectedSpeciality.clinicalOverview}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0F172A] mb-3">
                    Core Clinical Procedures
                  </h4>
                  <ul className="space-y-2">
                    {selectedSpeciality.treatments.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#334155]">
                        <CheckCircle2 className="w-4 h-4 text-[#006B5E] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-[#0F172A] mb-3">
                    Dedicated Infrastructure
                  </h4>
                  <ul className="space-y-2">
                    {selectedSpeciality.technology.map((tech) => (
                      <li key={tech} className="flex items-start gap-2 text-sm text-[#334155]">
                        <span className="text-[#006B5E] font-bold" aria-hidden="true">
                          ·
                        </span>
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>

                  {leadDoctor && (
                    <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                      <p className="text-xs font-medium text-[#475569]">Lead Clinical Chair</p>
                      <p className="text-sm font-bold text-[#0F172A] mt-0.5">{leadDoctor.name}</p>
                      <p className="text-xs text-[#475569]">{leadDoctor.designation}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] px-6 py-4 bg-[#F8FAFC] flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#475569] tabular-nums">
                {selectedSpeciality.annualProcedures}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSpeciality(null)}
                  className="px-4 py-2 text-sm font-medium text-[#334155] hover:text-[#0F172A] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const spec = selectedSpeciality;
                    setSelectedSpeciality(null);
                    onBookSpeciality(spec);
                  }}
                  className="px-5 py-2 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
