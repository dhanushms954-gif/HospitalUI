import { useEffect, useState } from 'react';
import { BookingModal, BookingPrefill } from './components/BookingModal';
import { CampusesSection } from './components/CampusesSection';
import { DoctorsSection } from './components/DoctorsSection';
import { Footer } from './components/Footer';
import { HealthPackagesSection } from './components/HealthPackagesSection';
import { HeroSection } from './components/HeroSection';
import { MyBookingsDrawer } from './components/MyBookingsDrawer';
import { Navbar } from './components/Navbar';
import { PatientStoriesAndLibrary } from './components/PatientStoriesAndLibrary';
import { SpecialitiesSection } from './components/SpecialitiesSection';
import {
  AppointmentRecord,
  CampusId,
  Doctor,
  HealthPackage,
  Speciality,
} from './types/hospital';

const STORAGE_KEY = 'amrutha_hospital_appointments_v1';

export default function App() {
  const [selectedCampus, setSelectedCampus] = useState<CampusId>('all');
  const [doctorSearchQuery, setDoctorSearchQuery] = useState<string>('');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({
    mode: 'consultation',
  });

  const [myBookingsOpen, setMyBookingsOpen] = useState(false);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AppointmentRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota issues
    }
  }, [appointments]);

  const handleQuickSearch = (query: string, campus: CampusId) => {
    setDoctorSearchQuery(query);
    setSelectedCampus(campus);
    const el = document.getElementById('doctors');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const openConsultationBooking = (prefill?: Partial<BookingPrefill>) => {
    setBookingPrefill({
      mode: 'consultation',
      campusId: selectedCampus === 'all' ? 'bengaluru' : selectedCampus,
      ...prefill,
    });
    setBookingOpen(true);
  };

  const handleBookSpeciality = (speciality: Speciality) => {
    openConsultationBooking({
      mode: 'consultation',
      specialityId: speciality.id,
      doctorId: speciality.leadDoctorId,
    });
  };

  const handleBookDoctor = (doctor: Doctor, preferredSlot?: string) => {
    openConsultationBooking({
      mode: 'consultation',
      campusId: doctor.campusId,
      specialityId: doctor.specialityId,
      doctorId: doctor.id,
      timeSlot: preferredSlot,
    });
  };

  const handleBookPackage = (pkg: HealthPackage) => {
    setBookingPrefill({
      mode: 'checkup',
      campusId: selectedCampus === 'all' ? 'bengaluru' : selectedCampus,
      packageId: pkg.id,
    });
    setBookingOpen(true);
  };

  const handleSaveAppointment = (record: AppointmentRecord) => {
    setAppointments((prev) => [record, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar onBookAppointment={() => openConsultationBooking()} />

      <main className="flex-1">
        <HeroSection
          selectedCampus={selectedCampus}
          onSelectCampus={setSelectedCampus}
          onQuickSearch={handleQuickSearch}
          onBookAppointment={() => openConsultationBooking()}
          onOpenSecondOpinion={() =>
            openConsultationBooking({ mode: 'second_opinion' })
          }
          onOpenCheckups={() => {
            document.getElementById('checkups')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenMyBookings={() => setMyBookingsOpen(true)}
          savedBookingsCount={appointments.length}
        />

        <SpecialitiesSection onBookSpeciality={handleBookSpeciality} />

        <DoctorsSection
          searchQuery={doctorSearchQuery}
          onSearchQueryChange={setDoctorSearchQuery}
          selectedCampus={selectedCampus}
          onSelectCampus={setSelectedCampus}
          onBookDoctor={handleBookDoctor}
        />

        <HealthPackagesSection onBookPackage={handleBookPackage} />

        <CampusesSection
          onBookAtCampus={(campusId) => openConsultationBooking({ campusId })}
          onOpenInternationalDesk={() =>
            openConsultationBooking({ mode: 'second_opinion', campusId: 'bengaluru' })
          }
        />

        <PatientStoriesAndLibrary />
      </main>

      <Footer onBookAppointment={() => openConsultationBooking()} />

      <BookingModal
        isOpen={bookingOpen}
        prefill={bookingPrefill}
        onClose={() => setBookingOpen(false)}
        onSaveAppointment={handleSaveAppointment}
        onViewMyBookings={() => setMyBookingsOpen(true)}
      />

      <MyBookingsDrawer
        isOpen={myBookingsOpen}
        appointments={appointments}
        onClose={() => setMyBookingsOpen(false)}
        onCancelAppointment={handleCancelAppointment}
        onBookNew={() => openConsultationBooking()}
      />
    </div>
  );
}
