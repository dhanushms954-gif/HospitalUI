import React, { useState } from 'react';
import { ArrowRight, BookOpen, Quote, X } from 'lucide-react';
import { HEALTH_ARTICLES, PATIENT_STORIES } from '../data/hospitalData';
import { HealthArticle } from '../types/hospital';

export const PatientStoriesAndLibrary: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<HealthArticle | null>(null);

  return (
    <>
      {/* Patient Outcomes & Stories (Claim-to-Proof Adjacency) */}
      <section id="patient-stories" className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-8 border-b border-[#E2E8F0]">
            <p className="text-xs font-semibold text-[#006B5E] tracking-wide">
              Clinical Outcomes &amp; Patient Voices
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
              Documented Recovery Pathways Across Complex Procedures
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PATIENT_STORIES.map((story) => (
              <article
                key={story.id}
                className="bg-[#F8FAFC] border border-[#DCE3E2] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#475569]">
                    <span>{story.department}</span>
                    <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">·</span>
                    <span>{story.procedure}</span>
                  </p>

                  <p className="mt-3 text-sm font-semibold text-[#006B5E]">
                    {story.outcomeMetric}
                  </p>

                  <p className="mt-3 text-xs text-[#475569] leading-relaxed">
                    {story.beforeSummary}
                  </p>

                  <blockquote className="mt-4 pt-4 border-t border-[#E2E8F0] text-sm text-[#0F172A] leading-relaxed">
                    <Quote
                      className="w-4 h-4 text-[#006B5E]/60 mb-1.5"
                      aria-hidden="true"
                    />
                    “{story.outcomeQuote}”
                  </blockquote>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    {story.patientName}
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">
                    {story.ageCity} · Treated by {story.consultantName}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Health Library & Physician Insights */}
      <section id="health-library" className="py-16 lg:py-20 bg-[#F6F8F8] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DCE3E2]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#006B5E] tracking-wide">
                Amrutha Health Library
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
                Clinical Briefings Authored by Our Specialists
              </h2>
            </div>
            <span className="text-xs font-medium text-[#475569] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#006B5E]" aria-hidden="true" />
              <span>Peer-reviewed patient education</span>
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {HEALTH_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-[#DCE3E2] rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#006B5E]"
              >
                <div>
                  <p className="text-xs font-medium text-[#475569]">
                    <span>{article.category}</span>
                    <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                    <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </p>

                  <h3 className="font-display text-lg font-bold text-[#0F172A] mt-2.5 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-sm text-[#475569] mt-2.5 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A] truncate">
                      {article.authorName}
                    </p>
                    <p className="text-xs text-[#475569] truncate">{article.authorRole}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#006B5E] hover:text-[#004D43] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="bg-white border border-[#DCE3E2] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-white border-b border-[#E2E8F0] px-6 py-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#475569]">
                  {selectedArticle.category} · {selectedArticle.publishedDate} ·{' '}
                  {selectedArticle.readTime}
                </p>
                <h3
                  id="article-modal-title"
                  className="font-display text-xl font-bold text-[#0F172A] mt-1"
                >
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close medical article"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#F1F5F9] shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="pb-4 border-b border-[#E2E8F0]">
                <p className="text-sm font-semibold text-[#0F172A]">
                  Reviewed by {selectedArticle.authorName}
                </p>
                <p className="text-xs text-[#475569]">{selectedArticle.authorRole}</p>
              </div>

              {selectedArticle.content.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="border-t border-[#E2E8F0] px-6 py-4 bg-[#F8FAFC] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors cursor-pointer"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
