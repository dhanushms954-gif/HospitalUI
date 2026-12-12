import React from 'react';
import { PhoneCall } from 'lucide-react';

interface FooterProps {
  onBookAppointment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookAppointment }) => {
  return (
    <footer className="bg-[#0F172A] text-[#CBD5E1]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-display text-lg font-bold text-white">
              Amrutha Super Speciality Hospital
            </p>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Quaternary care network accredited by JCI, NABH, and NABL across Bengaluru, Hyderabad, Chennai, and Mysuru.
            </p>
            <div className="pt-2 flex items-center gap-2 text-sm font-semibold text-white tabular-nums">
              <PhoneCall className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
              <span>24/7 Emergency Helpline: 1800-102-4488</span>
            </div>
          </div>

          {/* Clinical Links */}
          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-display font-semibold text-white">Clinical Centres</p>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <a href="#specialities" className="hover:text-white transition-colors">
                  Heart &amp; Vascular Institute
                </a>
              </li>
              <li>
                <a href="#specialities" className="hover:text-white transition-colors">
                  Neurosciences &amp; Spine
                </a>
              </li>
              <li>
                <a href="#specialities" className="hover:text-white transition-colors">
                  Comprehensive Cancer Centre
                </a>
              </li>
              <li>
                <a href="#specialities" className="hover:text-white transition-colors">
                  Robotic Orthopaedics
                </a>
              </li>
            </ul>
          </div>

          {/* Patient Resources */}
          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-display font-semibold text-white">Patient Services</p>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <a href="#doctors" className="hover:text-white transition-colors">
                  Find a Specialist Doctor
                </a>
              </li>
              <li>
                <a href="#checkups" className="hover:text-white transition-colors">
                  Preventive Health Checkups
                </a>
              </li>
              <li>
                <a href="#campuses" className="hover:text-white transition-colors">
                  International Patient Desk
                </a>
              </li>
              <li>
                <a href="#health-library" className="hover:text-white transition-colors">
                  Medical Health Library
                </a>
              </li>
            </ul>
          </div>

          {/* Action */}
          <div className="md:col-span-2 space-y-3">
            <p className="font-display text-sm font-semibold text-white">
              OPD Scheduling
            </p>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Book same-week specialist consultations or preventive screenings online.
            </p>
            <button
              type="button"
              onClick={onBookAppointment}
              className="w-full py-2 px-3.5 text-xs font-semibold text-white bg-[#006B5E] hover:bg-[#00554B] rounded-lg transition-colors cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()} Amrutha Super Speciality Hospital Trust. All clinical rights reserved.
          </p>
          <p>
            Patient Grievance Desk · Biomedical Waste Compliance · NABH Clinical Governance
          </p>
        </div>
      </div>
    </footer>
  );
};
