import type {
  EventSportDetail,
  EventRaceCategory,
  EventRaceKit,
  EventFacility,
  EventParticipant,
} from "../models/eventSportDetail.model";

import posterMetroMerdeka from "../assets/poster/Metro Merdeka 5K Fun Run.webp";
import posterMetroCity from "../assets/poster/Metro City Run 2027.webp";
import posterMetroNight from "../assets/poster/Metro Night Run 2027.webp";

// jersey
import jersey10KNightRunDepan from "../assets/images/jersey/Jersey_10K_Night_Run_Depan.webp";
import jersey10KNightRunBelakang from "../assets/images/jersey/Jersey_10K_Night_Run_Belakang.webp";

import jerseyLampungCyclingDay2027Depan from "../assets/images/jersey/Lampung Cycling Day 2027 Depan.webp";
import jerseyLampungCyclingDay2027Belakang from "../assets/images/jersey/Lampung Cycling Day 2027 Belakang.webp";
import jerseyMetroFutsalCup2027Depan from "../assets/images/jersey/Metro Futsal Cup 2027 Depan.webp";
import jerseyMetroFutsalCup2027Belakang from "../assets/images/jersey/Metro Futsal Cup 2027 Belakang.webp";
import jerseyMetroBadmintonOpen2027Depan from "../assets/images/jersey/Metro Badminton Open 2027 Depan.webp";
import jerseyMetroBadmintonOpen2027Belakang from "../assets/images/jersey/Metro Badminton Open 2027 Belakang.webp";
import jerseyMetroVolleyballCup2027Depan from "../assets/images/jersey/Metro Volleyball Cup 2027 Depan.webp";
import jerseyMetroVolleyballCup2027Belakang from "../assets/images/jersey/Metro Volleyball Cup 2027 Belakang.webp";

// medali
import medali10KNightRun from "../assets/images/medali/Medali 10K Night Run.webp";
import medaliLampungCyclingDay2027 from "../assets/images/medali/Medali Lampung Cycling Day 2027.webp";
import medaliMetroFutsalCup2027 from "../assets/images/medali/Medali Metro Futsal Cup 2027.webp";
import medaliMetroBadmintonOpen2027 from "../assets/images/medali/Medali Metro Badminton Open 2027.webp";
import medaliMetroVolleyballOpen2027 from "../assets/images/medali/Medali Metro Volleyball Cup 2027.webp";

// trofi
import trofiMetroFutsalCup2027 from "../assets/images/trofi/Trofi Metro Futsal Cup 2027.webp";
import trofiBadmintonMetro2027 from "../assets/images/trofi/Trofi Badminton Metro 2027.webp";
import trofiVolleyballMetro2027 from "../assets/images/trofi/Trofi Metro Volleyball Cup 2027.webp";

// route
import routeMetroNightRun10k from "../assets/images/route/route metro night run 10k.webp";
import routeMetroMerdeka5KFunRun5K from "../assets/images/route/route Metro Merdeka 5K Fun Run 5K.webp";
import routeMetroCityRun20275K from "../assets/images/route/route Metro City Run 2027 5K.webp";
import routeMetroCityRun20277_5K from "../assets/images/route/route Metro City Run 2027 7.5K.webp";
import routeMetroSunriseRun20275K from "../assets/images/route/route Metro Sunrise Run 2027 5K.webp";
import routeLampungCharityRun20277_5K from "../assets/images/route/route Lampung Charity Run 2027 7.5K.webp";
import routeMetroIndependenceRun20265K from "../assets/images/route/route Metro Independence Run 2026 5K.webp";
import routeMetroIndependenceRun20267_5K from "../assets/images/route/route Metro Independence Run 2026 7.5K.webp";
import routeMetroColorRun20265K from "../assets/images/route/route Metro Color Run 2026 5K.webp";
import routeLampungTrailRun202610K from "../assets/images/route/route Lampung Trail Run 2026 10K.webp";
import routeLampungCyclingDay202725K from "../assets/images/route/route Lampung Cycling Day 2027 25K.webp";
import routeLampungCyclingDay202750K from "../assets/images/route/route Lampung Cycling Day 2027 50K.webp";
import routeMetroGranFondo202750K from "../assets/images/route/route Metro Gran Fondo 2027 50K.webp";
import routeMetroGranFondo2027100K from "../assets/images/route/route Metro Gran Fondo 2027 100K.webp";
import routeLampungBikeFestival202620K from "../assets/images/route/route Lampung Bike Festival 2026 20K.webp";
import routeLampungBikeFestival202640K from "../assets/images/route/route Lampung Bike Festival 2026 40K.webp";

// ==========================================
// HELPER
// ==========================================

const createCategories = (
  categories: EventRaceCategory[],
): EventRaceCategory[] => categories;

const createParticipants = (
  participants: EventParticipant[],
): EventParticipant[] => participants;

const createRunningKits = (): EventRaceKit[] => [
  {
    id: "jersey",
    name: "Official Running Jersey",
    description: "Jersey resmi event dengan bahan ringan dan nyaman digunakan.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    note: "Ukuran jersey dipilih saat pendaftaran.",
    image: [
      {
        alt: "jersey bagian depan",
        src: jersey10KNightRunDepan,
      },
      {
        alt: "jersey bagian belakang",
        src: jersey10KNightRunBelakang,
      },
    ],
  },
  {
    id: "medal",
    name: "Finisher Medal",
    description:
      "Medali khusus bagi peserta yang berhasil menyelesaikan lomba.",
    note: "Eksklusif Finisher Sebelum COT.",
    image: [
      {
        alt: "medali 10k night run",
        src: medali10KNightRun,
      },
    ],
  },
  {
    id: "bib",
    name: "Race Bib",
    description: "Nomor dada peserta yang digunakan selama perlombaan.",
  },
];

const createCyclingKits = (): EventRaceKit[] => [
  {
    id: "jersey",
    name: "Cycling Jersey",
    description: "Jersey resmi peserta dengan bahan breathable.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: [
      {
        alt: "jersey bagian depan",
        src: jerseyLampungCyclingDay2027Depan,
      },
      {
        alt: "jersey bagian belakang",
        src: jerseyLampungCyclingDay2027Belakang,
      },
    ],
  },
  {
    id: "medal",
    name: "Finisher Medal",
    description: "Medali apresiasi untuk peserta yang menyelesaikan rute.",
    note: "Eksklusif untuk peserta yang berhasil menyelesaikan rute.",
    image: [
      {
        alt: "medali lampung cycling day 2027",
        src: medaliLampungCyclingDay2027,
      },
    ],
  },
  {
    id: "race-number",
    name: "Bike Number",
    description: "Nomor identitas peserta untuk sepeda.",
  },
];

const createTeamKits = (): EventRaceKit[] => [
  {
    id: "jersey",
    name: "Official Team Jersey",
    description: "Jersey resmi untuk seluruh anggota tim.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: [
      {
        alt: "jersey bagian depan",
        src: jerseyMetroFutsalCup2027Depan,
      },
      {
        alt: "jersey bagian belakang",
        src: jerseyMetroFutsalCup2027Belakang,
      },
    ],
  },
  {
    id: "medal",
    name: "Trophy & Winner Medal",
    description: "Piala dan medali untuk pemenang lomba futsal.",
    note: "Eksklusif untuk tim pemenang turnamen.",
    image: [
      {
        alt: "medali metro futsal cup 2027",
        src: medaliMetroFutsalCup2027,
      },
      {
        alt: "trofi metro futsal cup 2027",
        src: trofiMetroFutsalCup2027,
      },
    ],
  },
  {
    id: "certificate",
    name: "Certificate",
    description: "Sertifikat keikutsertaan untuk peserta.",
  },
];

const createBadmintonKits = (): EventRaceKit[] => [
  {
    id: "jersey",
    name: "Official Event Jersey",
    description: "Jersey resmi peserta turnamen.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: [
      {
        alt: "jersey bagian depan",
        src: jerseyMetroBadmintonOpen2027Depan,
      },
      {
        alt: "jersey bagian belakang",
        src: jerseyMetroBadmintonOpen2027Belakang,
      },
    ],
  },
  {
    id: "id-card",
    name: "Player ID Card",
    description: "Identitas resmi pemain selama turnamen.",
  },
  {
    id: "medal",
    name: "Trophy & Winner Medal",
    description: "Piala dan medali untuk pemenang turnamen badminton.",
    note: "Eksklusif untuk pemain pemenang turnamen.",
    image: [
      {
        alt: "medali metro badminton cup 2027",
        src: medaliMetroBadmintonOpen2027,
      },
      {
        alt: "trofi metro badminton cup 2027",
        src: trofiBadmintonMetro2027,
      },
    ],
  },
  {
    id: "certificate",
    name: "Certificate",
    description: "Sertifikat keikutsertaan turnamen.",
  },
];

const createVolleyballKits = (): EventRaceKit[] => [
  {
    id: "jersey",
    name: "Official Team Jersey",
    description: "Jersey resmi untuk seluruh anggota tim.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: [
      {
        alt: "jersey bagian depan",
        src: jerseyMetroVolleyballCup2027Depan,
      },
      {
        alt: "jersey bagian belakang",
        src: jerseyMetroVolleyballCup2027Belakang,
      },
    ],
  },
  {
    id: "medal",
    name: "Trophy & Winner Medal",
    description: "Piala dan medali untuk pemenang lomba voli.",
    note: "Eksklusif untuk tim pemenang turnamen.",
    image: [
      {
        alt: "medali metro volleyball cup 2027",
        src: medaliMetroVolleyballOpen2027,
      },
      {
        alt: "trofi metro volleyball cup 2027",
        src: trofiVolleyballMetro2027,
      },
    ],
  },
  {
    id: "certificate",
    name: "Certificate",
    description: "Sertifikat keikutsertaan untuk peserta.",
  },
];

const createRunningFacilities = (): EventFacility[] => [
  {
    id: "water-station",
    name: "Water Station",
    description: "Pos penyedia air minum selama perlombaan.",
    icon: "droplets",
  },
  {
    id: "medical",
    name: "Medical Support",
    description: "Tim medis dan pertolongan pertama.",
    icon: "heart-pulse",
  },
  {
    id: "insurance",
    name: "Participant Insurance",
    description: "Perlindungan asuransi selama kegiatan.",
    icon: "shield-check",
  },
  {
    id: "documentation",
    name: "Event Documentation",
    description: "Dokumentasi foto kegiatan.",
    icon: "camera",
  },
];

const createCyclingFacilities = (): EventFacility[] => [
  {
    id: "hydration",
    name: "Hydration Station",
    description: "Pos air minum di sepanjang rute.",
    icon: "droplets",
  },
  {
    id: "medical",
    name: "Medical Support",
    description: "Dukungan medis selama kegiatan.",
    icon: "heart-pulse",
  },
  {
    id: "mechanic",
    name: "Bike Support",
    description: "Bantuan teknis untuk kendala sepeda.",
    icon: "wrench",
  },
  {
    id: "documentation",
    name: "Event Documentation",
    description: "Dokumentasi kegiatan.",
    icon: "camera",
  },
];

const createTeamFacilities = (): EventFacility[] => [
  {
    id: "venue",
    name: "Competition Venue",
    description: "Fasilitas lapangan pertandingan.",
    icon: "map-pin",
  },
  {
    id: "medical",
    name: "Medical Support",
    description: "Petugas medis selama pertandingan.",
    icon: "heart-pulse",
  },
  {
    id: "referee",
    name: "Official Referee",
    description: "Wasit dan perangkat pertandingan.",
    icon: "clipboard-check",
  },
  {
    id: "documentation",
    name: "Event Documentation",
    description: "Dokumentasi pertandingan.",
    icon: "camera",
  },
];

const createBadmintonFacilities = (): EventFacility[] => [
  {
    id: "venue",
    name: "Competition Venue",
    description: "Lapangan pertandingan indoor.",
    icon: "map-pin",
  },
  {
    id: "shuttlecock",
    name: "Official Shuttlecock",
    description: "Kok resmi yang digunakan dalam pertandingan.",
    icon: "circle-dot",
  },
  {
    id: "medical",
    name: "Medical Support",
    description: "Dukungan medis selama turnamen.",
    icon: "heart-pulse",
  },
  {
    id: "documentation",
    name: "Event Documentation",
    description: "Dokumentasi pertandingan.",
    icon: "camera",
  },
];

// ==========================================
// DATA DETAIL EVENT
// ==========================================

export const eventSportDetailData: EventSportDetail[] = [
  // ==========================================
  // RUNNING
  // ==========================================

  {
    eventId: 1,
    category: 2,
    eventName: "Metro Merdeka 5K Fun Run",
    date: new Date("2027-08-17"),
    registrationDeadline: new Date("2027-08-10"),
    img: posterMetroMerdeka,
    description:
      "Metro Merdeka 5K Fun Run merupakan kegiatan olahraga lari untuk memeriahkan Hari Kemerdekaan Republik Indonesia. Event ini terbuka bagi masyarakat umum dengan suasana olahraga yang meriah dan penuh kebersamaan.",
    organizer: "Dinas Kepemudaan, Olahraga dan Pariwisata Kota Metro",
    time: "06:00 WIB",
    startPoint: "Taman Merdeka, Kota Metro",
    participantQuota: 2000,
    registeredCount: 1545,
    raceCategories: createCategories([
      {
        id: "5k",
        name: "5K Fun Run",
        description: "Kategori lari santai sejauh 5 kilometer.",
        distance: 5,
        quota: 1200,
        remainingQuota: 340,
        price: 125000,
        status: 3,
      },
      {
        id: "5k-community",
        name: "5K Community",
        description: "Kategori lari komunitas sejauh 5 kilometer.",
        distance: 5,
        quota: 800,
        remainingQuota: 115,
        price: 125000,
        status: 3,
      },
    ]),
    raceKits: createRunningKits(),
    facilities: createRunningFacilities(),
    route: {
      startPoint: "Taman Merdeka",
      finishPoint: "Taman Merdeka",
      description:
        "Rute mengelilingi kawasan pusat Kota Metro dengan jalur yang telah ditentukan panitia.",
      distances: [5],
      elevation: "Relatif datar",
      image: [routeMetroMerdeka5KFunRun5K],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2027-06-10"), new Date("2027-08-10")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Metro Merdeka 5K Fun Run secara online.",
      },
      {
        date: [new Date(2027, 7, 17)],
        id: "check-in",
        time: ["05:00 WIB"],
        title: "Participant Check-in",
        description:
          "Peserta melakukan registrasi ulang dan pengambilan perlengkapan.",
      },
      {
        date: [new Date(2027, 7, 17)],
        id: "warm-up",
        time: ["05:45 WIB"],
        title: "Warm Up",
        description: "Pemanasan bersama sebelum perlombaan dimulai.",
      },
      {
        date: [new Date(2027, 7, 17)],
        id: "start",
        time: ["06:00 WIB"],
        title: "Race Start",
        description: "Pelepasan seluruh peserta kategori 5K.",
      },
      {
        date: [new Date(2027, 7, 17)],
        id: "finish",
        time: ["08:00 WIB"],
        title: "Finish & Awarding",
        description: "Penyelesaian lomba dan penyerahan medali.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-001",
        bib: "MM001",
        name: "Andi Pratama",
        categoryId: "5k",
        status: 2,
      },
      {
        id: "p-002",
        bib: "MM002",
        name: "Siti Rahma",
        categoryId: "5k-community",
        status: 2,
      },
    ]),
  },

  {
    eventId: 2,
    category: 2,
    eventName: "Metro City Run 2027",
    date: new Date("2027-05-24"),
    registrationDeadline: new Date("2027-05-17"),
    img: posterMetroCity,
    description:
      "Metro City Run 2027 merupakan event lari yang mengajak masyarakat untuk menerapkan gaya hidup sehat melalui kegiatan olahraga bersama di Kota Metro.",
    organizer: "Dinas Kepemudaan, Olahraga dan Pariwisata Kota Metro",
    time: "06:00 WIB",
    startPoint: "Lapangan Samber, Kota Metro",
    participantQuota: 1500,
    registeredCount: 620,
    raceCategories: createCategories([
      {
        id: "5k",
        name: "5K",
        description: "Kategori lari sejauh 5 kilometer.",
        distance: 5,
        quota: 900,
        remainingQuota: 400,
        price: 150000,
        status: 2,
      },
      {
        id: "7-5k",
        name: "7.5K",
        description: "Kategori lari sejauh 7,5 kilometer.",
        distance: 7.5,
        quota: 600,
        remainingQuota: 480,
        price: 175000,
        status: 2,
      },
    ]),
    raceKits: createRunningKits(),
    facilities: createRunningFacilities(),
    route: {
      startPoint: "Lapangan Samber",
      finishPoint: "Lapangan Samber",
      description: "Rute lari melewati sejumlah jalan utama di Kota Metro.",
      distances: [5, 7.5],
      elevation: "Relatif datar",
      image: [routeMetroCityRun20275K, routeMetroCityRun20277_5K],
    },
    timeline: [
      {
        id: "registration",
        date: [new Date("2027-03-17"), new Date("2027-05-17")],
        time: [],
        title: "Registrasi Peserta Online",
        description:
          "Pendaftaran peserta kategori 5K dan 10K melalui platform Metro Sport Event.",
      },
      {
        id: "race-pack",
        date: [new Date(2027, 4, 22), new Date(2027, 4, 23)],
        time: ["10:00 - 20:00 WIB"],
        title: "Pengambilan Race Pack",
        description:
          "Pengambilan jersey resmi, nomor BIB, dan chip timing di Gedung Sesat Agung Kota Metro.",
      },
      {
        id: "opening",
        date: [new Date(2027, 4, 24)],
        time: ["05:15 WIB"],
        title: "Pembukaan Acara & Pemanasan",
        description:
          "Sambutan resmi Dispora Kota Metro dan sesi pemanasan bersama di Lapangan Samber.",
      },
      {
        id: "start",
        date: [new Date(2027, 4, 24)],
        time: ["05:45 WIB"],
        title: "Start Lomba (Flag Off)",
        description:
          "Pelepasan kategori 10K Competitive pukul 05.45 WIB diikuti kategori 5K Fun Run pukul 06.00 WIB.",
      },
      {
        id: "finish",
        date: [new Date(2027, 4, 24)],
        time: ["07:30 WIB"],
        title: "Finish Line & Pengalungan Medali",
        description:
          "Seluruh finisher menerima medali resmi dan akses refreshment zone.",
      },
      {
        id: "awarding",
        date: [new Date(2027, 4, 24)],
        time: ["08:30 WIB"],
        title: "Penyerahan Hadiah Podium",
        description:
          "Pengumuman juara kategori 10K Putra/Putri dan pembagian doorprize.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-003",
        bib: "MCR001",
        name: "Rizky Saputra",
        categoryId: "5k",
        status: 2,
      },
      {
        id: "p-004",
        bib: "MCR002",
        name: "Dewi Anggraini",
        categoryId: "7-5k",
        status: 2,
      },
    ]),
  },

  {
    eventId: 3,
    category: 2,
    eventName: "Metro Night Run 2027",
    date: new Date("2027-09-12"),
    registrationDeadline: new Date("2027-09-05"),
    img: posterMetroNight,
    description:
      "Metro Night Run 2027 merupakan kegiatan lari malam yang menghadirkan pengalaman olahraga berbeda dengan suasana Kota Metro pada malam hari.",
    organizer: "Dinas Kepemudaan, Olahraga dan Pariwisata Kota Metro",
    time: "19:00 WIB",
    startPoint: "Jl. Jend. Sudirman, Kota Metro",
    participantQuota: 1200,
    registeredCount: 0,
    raceCategories: createCategories([
      {
        id: "10k",
        name: "10K Night Run",
        description: "Kategori lari malam sejauh 10 kilometer.",
        distance: 10,
        quota: 1200,
        remainingQuota: 1200,
        price: 175000,
        status: 4,
      },
    ]),
    raceKits: createRunningKits(),
    facilities: createRunningFacilities(),
    route: {
      startPoint: "Taman Merdeka Metro",
      finishPoint: "Taman Merdeka Metro",
      description: "Rute malam melewati kawasan perkotaan Kota Metro.",
      distances: [10],
      elevation: "Relatif datar",
      image: [routeMetroNightRun10k],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2027-07-05"), new Date("2027-09-05")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Metro Night Run 2027 secara online.",
      },
      {
        date: [new Date(2027, 8, 12)],
        id: "check-in",
        time: ["17:30 WIB"],
        title: "Participant Check-in",
        description: "Pemeriksaan peserta dan pengambilan perlengkapan.",
      },
      {
        date: [new Date(2027, 8, 12)],
        id: "opening",
        time: ["18:30 WIB"],
        title: "Opening",
        description: "Pembukaan dan pengarahan teknis.",
      },
      {
        date: [new Date(2027, 8, 12)],
        id: "start",
        time: ["19:00 WIB"],
        title: "Night Run Start",
        description: "Pelepasan peserta.",
      },
      {
        date: [new Date(2027, 8, 12)],
        id: "finish",
        time: ["21:00 WIB"],
        title: "Finish & Closing",
        description: "Penyelesaian kegiatan.",
      },
    ],
    participants: [],
  },

  {
    eventId: 4,
    category: 2,
    eventName: "Metro Sunrise Run 2027",
    date: new Date("2027-04-11"),
    registrationDeadline: new Date("2027-04-04"),
    img: posterMetroCity,
    description:
      "Metro Sunrise Run 2027 merupakan kegiatan olahraga pagi yang mengajak masyarakat menikmati suasana pagi sambil menjaga kebugaran tubuh.",
    organizer: "Dinas Kepemudaan, Olahraga dan Pariwisata Kota Metro",
    time: "05:30 WIB",
    startPoint: "Taman Merdeka, Kota Metro",
    participantQuota: 1000,
    registeredCount: 375,
    raceCategories: createCategories([
      {
        id: "5k",
        name: "5K Sunrise Run",
        description: "Kategori lari pagi sejauh 5 kilometer.",
        distance: 5,
        quota: 600,
        remainingQuota: 350,
        price: 100000,
        status: 3,
      },
      {
        id: "10k",
        name: "10K Sunrise Run",
        description: "Kategori lari pagi sejauh 10 kilometer.",
        distance: 10,
        quota: 400,
        remainingQuota: 275,
        price: 125000,
        status: 3,
      },
    ]),
    raceKits: createRunningKits(),
    facilities: createRunningFacilities(),
    route: {
      startPoint: "Taman Merdeka",
      finishPoint: "Taman Merdeka",
      description: "Rute lari pagi melalui kawasan pusat Kota Metro.",
      distances: [5, 10],
      elevation: "Relatif datar",
      image: [routeMetroSunriseRun20275K],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2027-02-04"), new Date("2027-04-04")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Metro Sunrise Run 2027 secara online.",
      },
      {
        date: [new Date(2027, 3, 11)],
        id: "check-in",
        time: ["04:30 WIB"],
        title: "Check-in",
        description: "Registrasi ulang peserta.",
      },
      {
        date: [new Date(2027, 3, 11)],
        id: "warm-up",
        time: ["05:15 WIB"],
        title: "Warm Up",
        description: "Pemanasan bersama.",
      },
      {
        date: [new Date(2027, 3, 11)],
        id: "start",
        time: ["05:30 WIB"],
        title: "Race Start",
        description: "Pelepasan peserta 5K dan 10K.",
      },
      {
        date: [new Date(2027, 3, 11)],
        id: "finish",
        time: ["07:30 WIB"],
        title: "Finish",
        description: "Penyelesaian kegiatan.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-005",
        bib: "MSR001",
        name: "Fajar Ramadhan",
        categoryId: "5k",
        status: 2,
      },
      {
        id: "p-006",
        bib: "MSR002",
        name: "Nadia Putri",
        categoryId: "10k",
        status: 2,
      },
    ]),
  },

  {
    eventId: 5,
    category: 2,
    eventName: "Lampung Charity Run 2027",
    date: new Date("2027-06-20"),
    registrationDeadline: new Date("2027-06-13"),
    img: posterMetroMerdeka,
    description:
      "Lampung Charity Run 2027 merupakan kegiatan lari yang menggabungkan aktivitas olahraga dengan semangat kepedulian sosial dan kebersamaan masyarakat.",
    organizer: "Panitia Lampung Charity Run",
    time: "06:00 WIB",
    startPoint: "Islamic Center, Kota Metro",
    participantQuota: 1000,
    registeredCount: 420,
    raceCategories: createCategories([
      {
        id: "7-5k",
        name: "7.5K Charity Run",
        description: "Kategori lari amal sejauh 7,5 kilometer.",
        distance: 7.5,
        quota: 1000,
        remainingQuota: 580,
        price: 85000,
        status: 2,
      },
    ]),
    raceKits: createRunningKits(),
    facilities: createRunningFacilities(),
    route: {
      startPoint: "Islamic Center",
      finishPoint: "Islamic Center",
      description: "Rute lari melewati area perkotaan Kota Metro.",
      distances: [7.5],
      elevation: "Relatif datar",
      image: [routeLampungCharityRun20277_5K],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2027-04-13"), new Date("2027-06-13")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Lampung Charity Run 2027 secara online.",
      },
      {
        date: [new Date(2027, 5, 20)],
        id: "check-in",
        time: ["05:00 WIB"],
        title: "Check-in",
        description: "Registrasi ulang peserta.",
      },
      {
        date: [new Date(2027, 5, 20)],
        id: "opening",
        time: ["05:45 WIB"],
        title: "Opening",
        description: "Pembukaan dan penyampaian tujuan kegiatan.",
      },
      {
        date: [new Date(2027, 5, 20)],
        id: "start",
        time: ["06:00 WIB"],
        title: "Charity Run Start",
        description: "Pelepasan peserta.",
      },
      {
        date: [new Date(2027, 5, 20)],
        id: "finish",
        time: ["08:00 WIB"],
        title: "Finish & Charity Session",
        description: "Penyelesaian kegiatan dan sesi sosial.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-007",
        bib: "LCR001",
        name: "Agus Setiawan",
        categoryId: "7-5k",
        status: 2,
      },
      {
        id: "p-008",
        bib: "LCR002",
        name: "Maya Sari",
        categoryId: "7-5k",
        status: 2,
      },
    ]),
  },

  {
    eventId: 6,
    category: 2,
    eventName: "Metro Independence Run 2026",
    date: new Date("2026-08-17"),
    registrationDeadline: new Date("2026-08-10"),
    img: posterMetroMerdeka,
    description:
      "Metro Independence Run 2026 merupakan kegiatan lari untuk memperingati Hari Kemerdekaan Republik Indonesia dengan melibatkan masyarakat umum.",
    organizer: "Dinas Kepemudaan, Olahraga dan Pariwisata Kota Metro",
    time: "06:00 WIB",
    startPoint: "Taman Merdeka, Kota Metro",
    participantQuota: 1500,
    registeredCount: 1500,
    raceCategories: createCategories([
      {
        id: "5k",
        name: "5K Independence Run",
        description: "Kategori lari 5 kilometer.",
        distance: 5,
        quota: 900,
        remainingQuota: 0,
        price: 100000,
        status: 5,
      },
      {
        id: "7-5k",
        name: "7.5K Independence Run",
        description: "Kategori lari 7,5 kilometer.",
        distance: 7.5,
        quota: 600,
        remainingQuota: 0,
        price: 125000,
        status: 5,
      },
    ]),
    raceKits: createRunningKits(),
    facilities: createRunningFacilities(),
    route: {
      startPoint: "Taman Merdeka",
      finishPoint: "Taman Merdeka",
      description: "Rute lari perayaan kemerdekaan di pusat Kota Metro.",
      distances: [5, 7.5],
      elevation: "Relatif datar",
      image: [
        routeMetroIndependenceRun20265K,
        routeMetroIndependenceRun20267_5K,
      ],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2026-06-10"), new Date("2026-08-10")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Metro Independence Run 2026 secara online.",
      },
      {
        date: [new Date(2026, 7, 17)],
        id: "check-in",
        time: ["05:00 WIB"],
        title: "Check-in",
        description: "Registrasi ulang peserta.",
      },
      {
        date: [new Date(2026, 7, 17)],
        id: "start",
        time: ["06:00 WIB"],
        title: "Race Start",
        description: "Pelepasan peserta.",
      },
      {
        date: [new Date(2026, 7, 17)],
        id: "finish",
        time: ["08:00 WIB"],
        title: "Finish & Awarding",
        description: "Penutupan dan penyerahan penghargaan.",
      },
    ],
    participants: [],
  },

  {
    eventId: 7,
    category: 2,
    eventName: "Metro Color Run 2026",
    date: new Date("2026-06-21"),
    registrationDeadline: new Date("2026-06-14"),
    img: posterMetroCity,
    description:
      "Metro Color Run 2026 merupakan kegiatan lari rekreatif yang menghadirkan pengalaman berolahraga dengan suasana penuh warna dan hiburan.",
    organizer: "Panitia Metro Color Run",
    time: "06:00 WIB",
    startPoint: "Lapangan Samber, Kota Metro",
    participantQuota: 1000,
    registeredCount: 1000,
    raceCategories: createCategories([
      {
        id: "5k",
        name: "5K Color Run",
        description: "Kategori lari rekreatif sejauh 5 kilometer.",
        distance: 5,
        quota: 1000,
        remainingQuota: 0,
        price: 90000,
        status: 5,
      },
    ]),
    raceKits: createRunningKits(),
    facilities: createRunningFacilities(),
    route: {
      startPoint: "Lapangan Samber",
      finishPoint: "Lapangan Samber",
      description: "Rute lari rekreatif di kawasan Kota Metro.",
      distances: [5],
      elevation: "Relatif datar",
      image: [routeMetroColorRun20265K],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2026-04-14"), new Date("2026-06-14")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Metro Color Run 2026 secara online.",
      },
      {
        date: [new Date(2026, 5, 21)],
        id: "check-in",
        time: ["05:00 WIB"],
        title: "Check-in",
        description: "Registrasi ulang peserta.",
      },
      {
        date: [new Date(2026, 5, 21)],
        id: "warm-up",
        time: ["05:45 WIB"],
        title: "Warm Up",
        description: "Pemanasan dan hiburan.",
      },
      {
        date: [new Date(2026, 5, 21)],
        id: "start",
        time: ["06:00 WIB"],
        title: "Color Run Start",
        description: "Pelepasan peserta.",
      },
      {
        date: [new Date(2026, 5, 21)],
        id: "finish",
        time: ["08:00 WIB"],
        title: "Closing",
        description: "Penutupan kegiatan.",
      },
    ],
    participants: [],
  },

  {
    eventId: 8,
    category: 2,
    eventName: "Lampung Trail Run 2026",
    date: new Date("2026-07-12"),
    registrationDeadline: new Date("2026-07-05"),
    img: posterMetroNight,
    description:
      "Lampung Trail Run 2026 merupakan kegiatan lari lintas alam yang memberikan pengalaman berlari melalui jalur dengan karakteristik medan alam.",
    organizer: "Panitia Lampung Trail Run",
    time: "06:00 WIB",
    startPoint: "Kawasan Gunung Betung, Lampung",
    participantQuota: 700,
    registeredCount: 700,
    raceCategories: createCategories([
      {
        id: "10k-trail",
        name: "10K Trail Run",
        description: "Kategori lari lintas alam sejauh 10 kilometer.",
        distance: 10,
        quota: 450,
        remainingQuota: 0,
        price: 175000,
        status: 5,
      },
    ]),
    raceKits: createRunningKits(),
    facilities: createRunningFacilities(),
    route: {
      startPoint: "Kawasan Gunung Betung",
      finishPoint: "Kawasan Gunung Betung",
      description:
        "Rute lintas alam melalui jalur perbukitan dan kawasan alam.",
      distances: [10],
      elevation: "Medan berbukit",
      image: [routeLampungTrailRun202610K],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2026-05-05"), new Date("2026-07-05")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Lampung Trail Run 2026 secara online.",
      },
      {
        date: [new Date(2026, 6, 12)],
        id: "check-in",
        time: ["05:00 WIB"],
        title: "Check-in",
        description: "Registrasi ulang peserta.",
      },
      {
        date: [new Date(2026, 6, 12)],
        id: "technical",
        time: ["05:30 WIB"],
        title: "Technical Briefing",
        description: "Pengarahan keselamatan dan teknis rute.",
      },
      {
        date: [new Date(2026, 6, 12)],
        id: "start",
        time: ["06:00 WIB"],
        title: "Trail Run Start",
        description: "Pelepasan peserta.",
      },
      {
        date: [new Date(2026, 6, 12)],
        id: "finish",
        time: ["11:00 WIB"],
        title: "Finish",
        description: "Penyelesaian kegiatan.",
      },
    ],
    participants: [],
  },

  // ==========================================
  // CYCLING
  // ==========================================

  {
    eventId: 9,
    category: 3,
    eventName: "Lampung Cycling Day 2027",
    date: new Date("2027-03-21"),
    registrationDeadline: new Date("2027-03-14"),
    img: posterMetroCity,
    description:
      "Lampung Cycling Day 2027 merupakan kegiatan bersepeda bersama yang mendorong gaya hidup sehat dan penggunaan sepeda sebagai aktivitas olahraga masyarakat.",
    organizer: "Panitia Lampung Cycling Day",
    time: "06:00 WIB",
    startPoint: "Lapangan Samber, Kota Metro",
    participantQuota: 800,
    registeredCount: 300,
    raceCategories: createCategories([
      {
        id: "fun-ride",
        name: "Fun Ride",
        description: "Kategori bersepeda santai untuk masyarakat umum.",
        distance: 25,
        quota: 500,
        remainingQuota: 300,
        price: 100000,
        status: 3,
      },
      {
        id: "long-ride",
        name: "Long Ride",
        description: "Kategori bersepeda jarak jauh.",
        distance: 50,
        quota: 300,
        remainingQuota: 200,
        price: 125000,
        status: 3,
      },
    ]),
    raceKits: createCyclingKits(),
    facilities: createCyclingFacilities(),
    route: {
      startPoint: "Lapangan Samber",
      finishPoint: "Lapangan Samber",
      description: "Rute bersepeda melewati kawasan Kota Metro dan sekitarnya.",
      distances: [25, 50],
      elevation: "Relatif datar",
      image: [routeLampungCyclingDay202725K, routeLampungCyclingDay202750K],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2027-01-14"), new Date("2027-03-14")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Lampung Cycling Day 2027 secara online.",
      },
      {
        date: [new Date(2027, 2, 21)],
        id: "check-in",
        time: ["05:00 WIB"],
        title: "Check-in",
        description: "Registrasi peserta dan pemeriksaan sepeda.",
      },
      {
        date: [new Date(2027, 2, 21)],
        id: "briefing",
        time: ["05:45 WIB"],
        title: "Technical Briefing",
        description: "Pengarahan keselamatan bersepeda.",
      },
      {
        date: [new Date(2027, 2, 21)],
        id: "start",
        time: ["06:00 WIB"],
        title: "Cycling Start",
        description: "Pelepasan peserta.",
      },
      {
        date: [new Date(2027, 2, 21)],
        id: "finish",
        time: ["09:00 WIB"],
        title: "Finish",
        description: "Peserta kembali ke garis akhir.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-009",
        bib: "LCD001",
        name: "Budi Santoso",
        categoryId: "fun-ride",
        status: 2,
      },
      {
        id: "p-010",
        bib: "LCD002",
        name: "Dimas Prakoso",
        categoryId: "long-ride",
        status: 2,
      },
    ]),
  },

  {
    eventId: 10,
    category: 3,
    eventName: "Metro Gran Fondo 2027",
    date: new Date("2027-04-18"),
    registrationDeadline: new Date("2027-04-11"),
    img: posterMetroMerdeka,
    description:
      "Metro Gran Fondo 2027 merupakan kegiatan bersepeda jarak jauh yang ditujukan bagi penggemar olahraga sepeda dengan beberapa pilihan tantangan jarak.",
    organizer: "Panitia Metro Gran Fondo",
    time: "06:00 WIB",
    startPoint: "Kota Metro, Lampung",
    participantQuota: 600,
    registeredCount: 250,
    raceCategories: createCategories([
      {
        id: "medio-fondo",
        name: "Medio Fondo",
        description: "Kategori bersepeda jarak menengah.",
        distance: 50,
        quota: 350,
        remainingQuota: 200,
        price: 200000,
        status: 2,
      },
      {
        id: "gran-fondo",
        name: "Gran Fondo",
        description: "Kategori bersepeda jarak jauh.",
        distance: 100,
        quota: 250,
        remainingQuota: 150,
        price: 250000,
        status: 2,
      },
    ]),
    raceKits: createCyclingKits(),
    facilities: createCyclingFacilities(),
    route: {
      startPoint: "Kota Metro",
      finishPoint: "Kota Metro",
      description: "Rute bersepeda jarak menengah dan jauh di wilayah Lampung.",
      distances: [50, 100],
      elevation: "Bervariasi",
      image: [routeMetroGranFondo202750K, routeMetroGranFondo2027100K],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2027-02-11"), new Date("2027-04-11")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Metro Gran Fondo 2027 secara online.",
      },
      {
        date: [new Date(2027, 3, 18)],
        id: "check-in",
        time: ["05:00 WIB"],
        title: "Check-in",
        description: "Registrasi dan pemeriksaan peserta.",
      },
      {
        date: [new Date(2027, 3, 18)],
        id: "briefing",
        time: ["05:45 WIB"],
        title: "Technical Briefing",
        description: "Pengarahan teknis dan keselamatan.",
      },
      {
        date: [new Date(2027, 3, 18)],
        id: "start",
        time: ["06:00 WIB"],
        title: "Gran Fondo Start",
        description: "Pelepasan peserta.",
      },
      {
        date: [new Date(2027, 3, 18)],
        id: "finish",
        time: ["12:00 WIB"],
        title: "Finish",
        description: "Penyelesaian kegiatan.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-011",
        bib: "MGF001",
        name: "Rangga Wijaya",
        categoryId: "medio-fondo",
        status: 2,
      },
      {
        id: "p-012",
        bib: "MGF002",
        name: "Arif Nugroho",
        categoryId: "gran-fondo",
        status: 2,
      },
    ]),
  },

  {
    eventId: 11,
    category: 3,
    eventName: "Lampung Bike Festival 2026",
    date: new Date("2026-08-09"),
    registrationDeadline: new Date("2026-08-02"),
    img: posterMetroCity,
    description:
      "Lampung Bike Festival 2026 merupakan festival sepeda yang menghadirkan kegiatan bersepeda bersama dan aktivitas komunitas sepeda.",
    organizer: "Panitia Lampung Bike Festival",
    time: "06:00 WIB",
    startPoint: "Lapangan Samber, Kota Metro",
    participantQuota: 700,
    registeredCount: 700,
    raceCategories: createCategories([
      {
        id: "fun-ride",
        name: "Fun Ride",
        description: "Kategori bersepeda santai.",
        distance: 20,
        quota: 450,
        remainingQuota: 0,
        price: 125000,
        status: 5,
      },
      {
        id: "community-ride",
        name: "Community Ride",
        description: "Kategori bersepeda komunitas.",
        distance: 40,
        quota: 250,
        remainingQuota: 0,
        price: 150000,
        status: 5,
      },
    ]),
    raceKits: createCyclingKits(),
    facilities: createCyclingFacilities(),
    route: {
      startPoint: "Lapangan Samber",
      finishPoint: "Lapangan Samber",
      description: "Rute festival sepeda di sekitar Kota Metro.",
      distances: [20, 40],
      elevation: "Relatif datar",
      image: [routeLampungBikeFestival202620K, routeLampungBikeFestival202640K],
    },
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2026-06-02"), new Date("2026-08-02")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Lampung Bike Festival 2026 secara online.",
      },
      {
        date: [new Date(2026, 7, 9)],
        id: "check-in",
        time: ["05:00 WIB"],
        title: "Check-in",
        description: "Registrasi peserta.",
      },
      {
        date: [new Date(2026, 7, 9)],
        id: "briefing",
        time: ["05:45 WIB"],
        title: "Briefing",
        description: "Pengarahan peserta.",
      },
      {
        date: [new Date(2026, 7, 9)],
        id: "start",
        time: ["06:00 WIB"],
        title: "Festival Ride Start",
        description: "Pelepasan peserta.",
      },
      {
        date: [new Date(2026, 7, 9)],
        id: "finish",
        time: ["09:00 WIB"],
        title: "Finish",
        description: "Penutupan kegiatan.",
      },
    ],
    participants: [],
  },

  // ==========================================
  // FOOTBALL
  // ==========================================

  {
    eventId: 12,
    category: 4,
    eventName: "Metro Futsal Cup 2027",
    date: new Date("2027-02-07"),
    registrationDeadline: new Date("2027-01-31"),
    img: posterMetroMerdeka,
    description:
      "Metro Futsal Cup 2027 merupakan turnamen futsal antartim yang menjadi wadah kompetisi dan pengembangan bakat olahraga futsal di Kota Metro.",
    organizer: "Panitia Metro Futsal Cup",
    time: "08:00 WIB",
    startPoint: "GOR Tejosari, Kota Metro",
    participantQuota: 32,
    registeredCount: 0,
    raceCategories: createCategories([
      {
        id: "open",
        name: "Open Tournament",
        description: "Kategori turnamen futsal terbuka untuk tim umum.",
        teamSize: 12,
        quota: 32,
        remainingQuota: 32,
        price: 250000,
        status: 4,
      },
    ]),
    raceKits: createTeamKits(),
    facilities: createTeamFacilities(),
    timeline: [
      {
        id: "online-registration",
        date: [new Date("2026-11-30"), new Date("2027-01-31")],
        time: [],
        title: "Batas Akhir Registrasi Online",
        description:
          "Batas akhir pendaftaran peserta Metro Futsal Cup 2027 secara online.",
      },
      {
        date: [new Date(2027, 1, 7)],
        id: "check-in",
        time: ["07:00 WIB"],
        title: "Team Registration",
        description: "Registrasi ulang dan verifikasi tim.",
      },
      {
        date: [new Date(2027, 1, 7)],
        id: "technical",
        time: ["08:00 WIB"],
        title: "Technical Meeting",
        description: "Pengarahan peraturan pertandingan.",
      },
      {
        date: [new Date(2027, 1, 7)],
        id: "match",
        time: ["09:00 WIB"],
        title: "Competition Start",
        description: "Pertandingan dimulai.",
      },
      {
        date: [new Date(2027, 1, 7)],
        id: "final",
        time: ["17:00 WIB"],
        title: "Final & Awarding",
        description: "Pertandingan final dan penyerahan penghargaan.",
      },
    ],
    participants: [],
  },

  {
    eventId: 13,
    category: 4,
    eventName: "Metro Football Championship 2027",
    date: new Date("2027-04-25"),
    registrationDeadline: new Date("2027-04-18"),
    img: posterMetroCity,
    description:
      "Metro Football Championship 2027 merupakan kompetisi sepak bola yang mempertemukan tim-tim terbaik untuk berkompetisi secara sportif.",
    organizer: "Panitia Metro Football Championship",
    time: "08:00 WIB",
    startPoint: "Stadion Tejosari, Kota Metro",
    participantQuota: 24,
    registeredCount: 10,
    raceCategories: createCategories([
      {
        id: "senior",
        name: "Senior Division",
        description: "Kategori kompetisi sepak bola senior.",
        teamSize: 18,
        quota: 16,
        remainingQuota: 8,
        price: 350000,
        status: 3,
      },
      {
        id: "youth",
        name: "Youth Division",
        description: "Kategori kompetisi sepak bola kelompok usia muda.",
        teamSize: 18,
        quota: 8,
        remainingQuota: 6,
        price: 250000,
        status: 3,
      },
    ]),
    raceKits: createTeamKits(),
    facilities: createTeamFacilities(),
    timeline: [
      {
        date: [new Date("2027-02-18"), new Date("2027-04-18")],
        id: "registration",
        time: ["07:00 WIB"],
        title: "Team Registration",
        description: "Verifikasi tim peserta.",
      },
      {
        date: [new Date(2027, 3, 25)],
        id: "opening",
        time: ["08:00 WIB"],
        title: "Opening Ceremony",
        description: "Pembukaan kompetisi.",
      },
      {
        date: [new Date(2027, 3, 25)],
        id: "match",
        time: ["09:00 WIB"],
        title: "Competition Start",
        description: "Pertandingan dimulai.",
      },
      {
        date: [new Date(2027, 3, 25)],
        id: "final",
        time: ["16:00 WIB"],
        title: "Final & Awarding",
        description: "Pertandingan final dan penghargaan.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-013",
        bib: "MFC001",
        name: "Metro United",
        categoryId: "senior",
        status: 2,
      },
      {
        id: "p-014",
        bib: "MFC002",
        name: "Tejosari FC",
        categoryId: "senior",
        status: 2,
      },
    ]),
  },

  {
    eventId: 14,
    category: 4,
    eventName: "Metro Futsal Championship 2026",
    date: new Date("2026-11-15"),
    registrationDeadline: new Date("2026-11-08"),
    img: posterMetroNight,
    description:
      "Metro Futsal Championship 2026 merupakan turnamen futsal yang diselenggarakan untuk mempertemukan tim futsal dalam kompetisi olahraga.",
    organizer: "Panitia Metro Futsal Championship",
    time: "08:00 WIB",
    startPoint: "GOR Tejosari, Kota Metro",
    participantQuota: 24,
    registeredCount: 24,
    raceCategories: createCategories([
      {
        id: "open",
        name: "Open Tournament",
        description: "Kategori turnamen futsal terbuka.",
        teamSize: 12,
        quota: 24,
        remainingQuota: 0,
        price: 200000,
        status: 5,
      },
    ]),
    raceKits: createTeamKits(),
    facilities: createTeamFacilities(),
    timeline: [
      {
        date: [new Date("2026-09-08"), new Date("2026-11-08")],
        id: "registration",
        time: ["07:00 WIB"],
        title: "Team Registration",
        description: "Registrasi ulang tim.",
      },
      {
        date: [new Date(2026, 10, 15)],
        id: "opening",
        time: ["08:00 WIB"],
        title: "Opening Ceremony",
        description: "Pembukaan turnamen.",
      },
      {
        date: [new Date(2026, 10, 15)],
        id: "match",
        time: ["09:00 WIB"],
        title: "Competition Start",
        description: "Pertandingan dimulai.",
      },
      {
        date: [new Date(2026, 10, 15)],
        id: "final",
        time: ["17:00 WIB"],
        title: "Final & Awarding",
        description: "Final dan penyerahan penghargaan.",
      },
    ],
    participants: [],
  },

  // ==========================================
  // BADMINTON
  // ==========================================

  {
    eventId: 15,
    category: 5,
    eventName: "Metro Badminton Open 2027",
    date: new Date("2027-02-28"),
    registrationDeadline: new Date("2027-02-21"),
    img: posterMetroNight,
    description:
      "Metro Badminton Open 2027 merupakan turnamen bulu tangkis yang terbuka bagi atlet dan komunitas untuk berkompetisi dalam beberapa nomor pertandingan.",
    organizer: "Panitia Metro Badminton Open",
    time: "08:00 WIB",
    startPoint: "GOR Tejosari, Kota Metro",
    participantQuota: 128,
    registeredCount: 60,
    raceCategories: createCategories([
      {
        id: "mens-single",
        name: "Men's Singles",
        description: "Pertandingan tunggal putra.",
        discipline: "single",
        quota: 32,
        remainingQuota: 20,
        price: 100000,
        status: 3,
      },
      {
        id: "womens-single",
        name: "Women's Singles",
        description: "Pertandingan tunggal putri.",
        discipline: "single",
        quota: 32,
        remainingQuota: 20,
        price: 100000,
        status: 3,
      },
      {
        id: "mens-double",
        name: "Men's Doubles",
        description: "Pertandingan ganda putra.",
        discipline: "double",
        quota: 32,
        remainingQuota: 16,
        price: 150000,
        status: 3,
      },
      {
        id: "mixed-double",
        name: "Mixed Doubles",
        description: "Pertandingan ganda campuran.",
        discipline: "mixed",
        quota: 32,
        remainingQuota: 12,
        price: 150000,
        status: 3,
      },
    ]),
    raceKits: createBadmintonKits(),
    facilities: createBadmintonFacilities(),
    timeline: [
      {
        date: [new Date("2026-12-21"), new Date("2027-02-21")],
        id: "registration",
        time: ["07:00 WIB"],
        title: "Player Registration",
        description: "Verifikasi identitas pemain.",
      },
      {
        date: [new Date(2027, 1, 28)],
        id: "technical",
        time: ["08:00 WIB"],
        title: "Technical Meeting",
        description: "Pengarahan peraturan pertandingan.",
      },
      {
        date: [new Date(2027, 1, 28)],
        id: "match",
        time: ["09:00 WIB"],
        title: "Match Start",
        description: "Pertandingan dimulai.",
      },
      {
        date: [new Date(2027, 1, 28)],
        id: "final",
        time: ["16:00 WIB"],
        title: "Final & Awarding",
        description: "Pertandingan final dan penghargaan.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-015",
        bib: "MBO001",
        name: "Fikri Ramadhan",
        categoryId: "mens-single",
        status: 2,
      },
      {
        id: "p-016",
        bib: "MBO002",
        name: "Dina Maharani",
        categoryId: "womens-single",
        status: 2,
      },
    ]),
  },

  {
    eventId: 16,
    category: 5,
    eventName: "Lampung Badminton Cup 2027",
    date: new Date("2027-05-16"),
    registrationDeadline: new Date("2027-05-09"),
    img: posterMetroCity,
    description:
      "Lampung Badminton Cup 2027 merupakan kompetisi bulu tangkis yang mempertemukan peserta dari berbagai daerah di Lampung.",
    organizer: "Panitia Lampung Badminton Cup",
    time: "08:00 WIB",
    startPoint: "GOR Sukung, Kotabumi",
    participantQuota: 96,
    registeredCount: 35,
    raceCategories: createCategories([
      {
        id: "mens-single",
        name: "Men's Singles",
        description: "Pertandingan tunggal putra.",
        discipline: "single",
        quota: 24,
        remainingQuota: 15,
        price: 150000,
        status: 2,
      },
      {
        id: "womens-single",
        name: "Women's Singles",
        description: "Pertandingan tunggal putri.",
        discipline: "single",
        quota: 24,
        remainingQuota: 17,
        price: 150000,
        status: 2,
      },
      {
        id: "mens-double",
        name: "Men's Doubles",
        description: "Pertandingan ganda putra.",
        discipline: "double",
        quota: 24,
        remainingQuota: 16,
        price: 200000,
        status: 2,
      },
      {
        id: "mixed-double",
        name: "Mixed Doubles",
        description: "Pertandingan ganda campuran.",
        discipline: "mixed",
        quota: 24,
        remainingQuota: 13,
        price: 200000,
        status: 2,
      },
    ]),
    raceKits: createBadmintonKits(),
    facilities: createBadmintonFacilities(),
    timeline: [
      {
        date: [new Date("2027-03-09"), new Date("2027-05-09")],
        id: "registration",
        time: ["07:00 WIB"],
        title: "Player Registration",
        description: "Registrasi dan verifikasi pemain.",
      },
      {
        date: [new Date(2027, 4, 16)],
        id: "technical",
        time: ["08:00 WIB"],
        title: "Technical Meeting",
        description: "Pengarahan teknis pertandingan.",
      },
      {
        date: [new Date(2027, 4, 16)],
        id: "match",
        time: ["09:00 WIB"],
        title: "Match Start",
        description: "Pertandingan dimulai.",
      },
      {
        date: [new Date(2027, 4, 16)],
        id: "final",
        time: ["16:00 WIB"],
        title: "Final & Awarding",
        description: "Final dan penyerahan penghargaan.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-017",
        bib: "LBC001",
        name: "Rian Kurniawan",
        categoryId: "mens-single",
        status: 2,
      },
      {
        id: "p-018",
        bib: "LBC002",
        name: "Putri Amelia",
        categoryId: "womens-single",
        status: 2,
      },
    ]),
  },

  {
    eventId: 17,
    category: 5,
    eventName: "Metro Badminton Open 2026",
    date: new Date("2026-09-20"),
    registrationDeadline: new Date("2026-09-13"),
    img: posterMetroNight,
    description:
      "Metro Badminton Open 2026 merupakan turnamen bulu tangkis yang diselenggarakan di Kota Metro untuk mengembangkan kompetisi dan minat masyarakat terhadap olahraga bulu tangkis.",
    organizer: "Panitia Metro Badminton Open",
    time: "08:00 WIB",
    startPoint: "GOR Tejosari, Kota Metro",
    participantQuota: 96,
    registeredCount: 96,
    raceCategories: createCategories([
      {
        id: "mens-single",
        name: "Men's Singles",
        description: "Pertandingan tunggal putra.",
        discipline: "single",
        quota: 24,
        remainingQuota: 0,
        price: 100000,
        status: 5,
      },
      {
        id: "womens-single",
        name: "Women's Singles",
        description: "Pertandingan tunggal putri.",
        discipline: "single",
        quota: 24,
        remainingQuota: 0,
        price: 100000,
        status: 5,
      },
      {
        id: "mens-double",
        name: "Men's Doubles",
        description: "Pertandingan ganda putra.",
        discipline: "double",
        quota: 24,
        remainingQuota: 0,
        price: 150000,
        status: 5,
      },
      {
        id: "mixed-double",
        name: "Mixed Doubles",
        description: "Pertandingan ganda campuran.",
        discipline: "mixed",
        quota: 24,
        remainingQuota: 0,
        price: 150000,
        status: 5,
      },
    ]),
    raceKits: createBadmintonKits(),
    facilities: createBadmintonFacilities(),
    timeline: [
      {
        date: [new Date("2026-07-13"), new Date("2026-09-13")],
        id: "registration",
        time: ["07:00 WIB"],
        title: "Player Registration",
        description: "Verifikasi peserta.",
      },
      {
        date: [new Date(2026, 8, 20)],
        id: "technical",
        time: ["08:00 WIB"],
        title: "Technical Meeting",
        description: "Pengarahan pertandingan.",
      },
      {
        date: [new Date(2026, 8, 20)],
        id: "match",
        time: ["09:00 WIB"],
        title: "Match Start",
        description: "Pertandingan dimulai.",
      },
      {
        date: [new Date(2026, 8, 20)],
        id: "final",
        time: ["16:00 WIB"],
        title: "Final & Awarding",
        description: "Penutupan turnamen.",
      },
    ],
    participants: [],
  },

  // ==========================================
  // VOLLEYBALL
  // ==========================================

  {
    eventId: 18,
    category: 6,
    eventName: "Metro Volleyball Cup 2027",
    date: new Date("2027-03-14"),
    registrationDeadline: new Date("2027-03-07"),
    img: posterMetroCity,
    description:
      "Metro Volleyball Cup 2027 merupakan kompetisi bola voli yang mempertemukan tim-tim peserta dalam pertandingan yang menjunjung tinggi sportivitas.",
    organizer: "Panitia Metro Volleyball Cup",
    time: "08:00 WIB",
    startPoint: "GOR Tejosari, Kota Metro",
    participantQuota: 24,
    registeredCount: 12,
    raceCategories: createCategories([
      {
        id: "mens",
        name: "Men's Division",
        description: "Kategori pertandingan bola voli putra.",
        teamSize: 12,
        quota: 12,
        remainingQuota: 6,
        price: 300000,
        status: 2,
      },
      {
        id: "womens",
        name: "Women's Division",
        description: "Kategori pertandingan bola voli putri.",
        teamSize: 12,
        quota: 12,
        remainingQuota: 6,
        price: 300000,
        status: 2,
      },
    ]),
    raceKits: createVolleyballKits(),
    facilities: createTeamFacilities(),
    timeline: [
      {
        date: [new Date("2027-01-07"), new Date("2027-03-07")],
        id: "registration",
        time: ["07:00 WIB"],
        title: "Team Registration",
        description: "Registrasi dan verifikasi tim.",
      },
      {
        date: [new Date(2027, 2, 14)],
        id: "opening",
        time: ["08:00 WIB"],
        title: "Opening Ceremony",
        description: "Pembukaan kompetisi.",
      },
      {
        date: [new Date(2027, 2, 14)],
        id: "match",
        time: ["09:00 WIB"],
        title: "Competition Start",
        description: "Pertandingan dimulai.",
      },
      {
        date: [new Date(2027, 2, 14)],
        id: "final",
        time: ["16:00 WIB"],
        title: "Final & Awarding",
        description: "Pertandingan final dan penghargaan.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-019",
        bib: "MVC001",
        name: "Metro Volleyball Club",
        categoryId: "mens",
        status: 2,
      },
      {
        id: "p-020",
        bib: "MVC002",
        name: "Metro Putri VC",
        categoryId: "womens",
        status: 2,
      },
    ]),
  },

  {
    eventId: 19,
    category: 6,
    eventName: "Lampung Volleyball League 2027",
    date: new Date("2027-05-30"),
    registrationDeadline: new Date("2027-05-23"),
    img: posterMetroMerdeka,
    description:
      "Lampung Volleyball League 2027 merupakan kompetisi bola voli antartim yang melibatkan peserta dari berbagai wilayah di Provinsi Lampung.",
    organizer: "Panitia Lampung Volleyball League",
    time: "08:00 WIB",
    startPoint: "GOR Sukung, Kotabumi",
    participantQuota: 32,
    registeredCount: 14,
    raceCategories: createCategories([
      {
        id: "mens",
        name: "Men's Division",
        description: "Kategori pertandingan bola voli putra.",
        teamSize: 12,
        quota: 16,
        remainingQuota: 9,
        price: 275000,
        status: 3,
      },
      {
        id: "womens",
        name: "Women's Division",
        description: "Kategori pertandingan bola voli putri.",
        teamSize: 12,
        quota: 16,
        remainingQuota: 9,
        price: 275000,
        status: 3,
      },
    ]),
    raceKits: createVolleyballKits(),
    facilities: createTeamFacilities(),
    timeline: [
      {
        date: [new Date("2027-03-23"), new Date("2027-05-23")],
        id: "registration",
        time: ["07:00 WIB"],
        title: "Team Registration",
        description: "Registrasi ulang dan verifikasi tim.",
      },
      {
        date: [new Date(2027, 4, 30)],
        id: "opening",
        time: ["08:00 WIB"],
        title: "Opening Ceremony",
        description: "Pembukaan liga.",
      },
      {
        date: [new Date(2027, 4, 30)],
        id: "match",
        time: ["09:00 WIB"],
        title: "League Start",
        description: "Pertandingan liga dimulai.",
      },
      {
        date: [new Date(2027, 4, 30)],
        id: "final",
        time: ["16:00 WIB"],
        title: "Match & Awarding",
        description: "Pertandingan dan penyerahan penghargaan.",
      },
    ],
    participants: createParticipants([
      {
        id: "p-021",
        bib: "LVL001",
        name: "Lampung Smash",
        categoryId: "mens",
        status: 2,
      },
      {
        id: "p-022",
        bib: "LVL002",
        name: "Kotabumi Volleyball",
        categoryId: "womens",
        status: 2,
      },
    ]),
  },

  {
    eventId: 20,
    category: 6,
    eventName: "Metro Volleyball Championship 2026",
    date: new Date("2026-10-04"),
    registrationDeadline: new Date("2026-09-27"),
    img: posterMetroNight,
    description:
      "Metro Volleyball Championship 2026 merupakan kompetisi bola voli yang diselenggarakan untuk mengembangkan prestasi dan partisipasi masyarakat dalam olahraga bola voli.",
    organizer: "Panitia Metro Volleyball Championship",
    time: "08:00 WIB",
    startPoint: "GOR Tejosari, Kota Metro",
    participantQuota: 24,
    registeredCount: 24,
    raceCategories: createCategories([
      {
        id: "mens",
        name: "Men's Division",
        description: "Kategori pertandingan bola voli putra.",
        teamSize: 12,
        quota: 12,
        remainingQuota: 0,
        price: 250000,
        status: 5,
      },
      {
        id: "womens",
        name: "Women's Division",
        description: "Kategori pertandingan bola voli putri.",
        teamSize: 12,
        quota: 12,
        remainingQuota: 0,
        price: 250000,
        status: 5,
      },
    ]),
    raceKits: createVolleyballKits(),
    facilities: createTeamFacilities(),
    timeline: [
      {
        date: [new Date("2026-07-27"), new Date("2026-09-27")],
        id: "registration",
        time: ["07:00 WIB"],
        title: "Team Registration",
        description: "Registrasi peserta.",
      },
      {
        date: [new Date(2026, 9, 4)],
        id: "opening",
        time: ["08:00 WIB"],
        title: "Opening Ceremony",
        description: "Pembukaan kompetisi.",
      },
      {
        date: [new Date(2026, 9, 4)],
        id: "match",
        time: ["09:00 WIB"],
        title: "Competition Start",
        description: "Pertandingan dimulai.",
      },
      {
        date: [new Date(2026, 9, 4)],
        id: "final",
        time: ["16:00 WIB"],
        title: "Final & Awarding",
        description: "Penutupan dan penyerahan penghargaan.",
      },
    ],
    participants: [],
  },
];
