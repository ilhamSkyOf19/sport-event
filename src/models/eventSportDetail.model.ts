export interface EventSportDetail {
  eventId: number;
  category: number;

  eventName: string;
  date: Date;
  img: string;

  // Informasi tambahan event
  description: string;
  organizer: string;
  time: string;
  startPoint: string;

  // Statistik peserta
  participantQuota: number;
  registeredCount: number;

  // Kategori pendaftaran
  raceCategories: EventRaceCategory[];

  // Perlengkapan dan fasilitas
  raceKits: EventRaceKit[];
  facilities: EventFacility[];

  // Rute
  route?: EventRoute;

  // Jadwal kegiatan
  timeline: EventTimeline[];

  // Daftar peserta
  participants: EventParticipant[];
}

export interface EventRaceCategory {
  id: string;
  name: string;
  description: string;

  // Relasi ke distance pada parent EventSport
  distanceId?: number;

  // Jarak aktual dalam kilometer
  distance?: number;

  // Football dan Volleyball
  teamSize?: number;

  // Badminton
  discipline?: "single" | "double" | "mixed";

  quota: number;
  remainingQuota: number;
  price: number;
  status: number;
}

export interface EventSportDetailImage {
  src?: string;
  alt: string;
}

export interface EventRaceKit {
  id: string;
  name: string;
  description: string;
  image?: EventSportDetailImage;
  sizes?: string[];
  note?: string;
}

export interface EventFacility {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface EventRoute {
  image?: string;
  startPoint: string;
  finishPoint: string;
  description: string;
  distances?: number[];
  elevation?: string;
}

export interface EventTimeline {
  id: string;
  date: string;
  time: string;
  title: string;
  description: string;
}

export interface EventParticipant {
  id: string;
  bib: string;
  name: string;
  categoryId: string;
  status: number;
}
