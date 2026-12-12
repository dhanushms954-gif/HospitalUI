import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { HEALTH_PACKAGES } from '../data/hospitalData';
import { HealthPackage } from '../types/hospital';

interface HealthPackagesSectionProps {
  onBookPackage: (pkg: HealthPackage) => void;
}

export const HealthPackagesSection: React.FC<HealthPackagesSectionProps> = ({
  onBookPackage,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="checkups" className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E8F0]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#006B5E] tracking-wide">
              Preventive Medicine
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
              Evidence-Based Health Checkup Programmes
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mt-2 leading-relaxed">
              Same-day diagnostic screening in dedicated executive health lounges with NABL-accredited pathology and same-evening physician review.
            </p>
          </div>
          <p className="text-xs font-medium text-[#475569]">
            8–10 hr overnight fasting advised for metabolic panels
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {HEALTH_PACKAGES.map((pkg) => {
            const isExpanded = expandedId === pkg.id;
            const visibleTests = isExpanded
              ? pkg.includedTests
              : pkg.includedTests.slice(0, 4);

            return (
              <article
                key={pkg.id}
                className="bg-[#F8FAFC] border border-[#DCE3E2] rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#006B5E]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#475569] tabular-nums">
                        <span>{pkg.parametersCount} Diagnostic Parameters</span>
                        <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">·</span>
                        <span>{pkg.duration}</span>
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#0F172A] mt-1.5">
                        {pkg.name}
                      </h3>
                      <p className="text-xs font-medium text-[#006B5E] mt-1">
                        {pkg.audience}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-display text-2xl font-bold text-[#0F172A] tabular-nums">
                        ₹{pkg.price.toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-[#475569]">All inclusive</p>
                    </div>
                  </div>

                  <p className="text-sm text-[#334155] mt-4 leading-relaxed">
                    {pkg.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                    <p className="text-xs font-semibold text-[#0F172A] mb-2.5">
                      Included Investigations &amp; Consultations
                    </p>
                    <ul className="space-y-2">
                      {visibleTests.map((test) => (
                        <li
                          key={test}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]"
                        >
                          <Check
                            className="w-4 h-4 text-[#006B5E] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{test}</span>
                        </li>
                      ))}
                    </ul>

                    {pkg.includedTests.length > 4 && (
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : pkg.id)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#006B5E] hover:text-[#004D43] cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            <span>Show fewer tests</span>
                            <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            <span>
                              View all {pkg.includedTests.length} included components
                            </span>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#475569]">
                    {pkg.fastingRequired ? 'Fasting required (morning slot)' : 'No fasting needed'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onBookPackage(pkg)}
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Health Check
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
