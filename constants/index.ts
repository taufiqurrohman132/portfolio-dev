import { FaYoutube, FaFacebook } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

import meta from "@/public/company/meta.png";
import starbucks from "@/public/company/starbucks.png";
import tesla from "@/public/company/tesla.png";
import shopify from "@/public/company/shopify.png";
import idcamp from "@/public/company/idcamp.jpg";
import tsd from "@/public/company/tsd.jpg";

// Experiences
// Experiences
export const EXPERIENCES = [
  {
    title: "Android Developer Magang",
    company_name: "PT Teknologi Sunan Drajat",
    icon: tsd,
    iconBg: "#E6DEDD",
    date: "Jan 2026 – Mar 2026",
    points: [
      "Membangun aplikasi monitoring latensi jaringan menggunakan Kotlin dengan Room Database (CRUD), arsitektur MVVM, dan Repository pattern yang menampilkan waktu respons beberapa URL setiap 5 detik.",
      "Mengintegrasikan Firebase Remote Config dan FCM untuk konfigurasi dinamis serta push notification.",
      "Mempelajari WebView SSL Pinning, penanganan mode offline, dan pengisian form otomatis berbasis NFC melalui tugas pelatihan internal.",
    ],
  },
  {
    title: "Awardee Beasiswa Android Developer (Level Menengah & Mahir)",
    company_name: "IDCamp (Indosat × Dicoding)",
    icon: idcamp,
    iconBg: "#383E56",
    date: "Okt 2024 – Sep 2025",
    points: [
      "Meraih beasiswa IDCamp Android Developer Awardee level Menengah (Jan 2025) dan level Mahir (Mei 2025), serta menyelesaikan sertifikasi Dicoding (Dasar Android, Menengah, SOLID, dan SQL).",
      "Mengembangkan Social Story App dengan feed cerita offline-first (Paging 3 + RemoteMediator + Room sebagai single source of truth), autentikasi berbasis token, upload gambar CameraX, peta Google Maps SDK, serta unit test JUnit dan UI test Espresso.",
      "Membangun Event Discovery App dengan fitur pencarian, favorit, notifikasi harian WorkManager, dan caching Retrofit + Room agar event yang sudah dimuat tetap dapat dibuka tanpa jaringan.",
    ],
  },
] as const;


export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/taufiqurrohman132",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://linkedin.com/in/taufiqurrohman132",
  },
  {
    name: "Instagram",
    icon: RxInstagramLogo,
    link: "https://instagram.com/taufiqurrohman.tr",
  },
] as const;
export const SKILL_DATA = [
  {
    skill_name: "Kotlin",
    image: "/mobile/kotlin.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Android",
    image: "/mobile/android.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Jetpack Compose",
    image: "/mobile/jetpack-compose-logo.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Android Studio",
    image: "/mobile/android-studio-icon.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Firebase",
    image: "/mobile/firebase.svg",
    width: 75,
    height: 75,
  },
  {
    skill_name: "MySQL",
    image: "/mobile/MySQL.svg",
    width: 75,
    height: 75,
  },
  {
    skill_name: "JUnit",
    image: "/mobile/JUnit.svg",
    width: 75,
    height: 75,
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "Material Design",
    image: "/mobile/Material_Design.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Figma",
    image: "/mobile/Figma.svg",
    width: 50,
    height: 50,
  },
  {
    skill_name: "Dart",
    image: "/mobile/Dart.svg",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Flutter",
    image: "/mobile/Flutter.svg",
    width: 70,
    height: 70,
  },
] as const;

export const BACKEND_SKILL = [
] as const;

export const FULLSTACK_SKILL = [
] as const;

export const OTHER_SKILL = [
] as const;


export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Currently building a JS Animation library",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
] as const;

export type ProjectStatus = "deployed" | "in-development";

export type Project = {
  id: number;
  title: string;
  des: string;
  img: string;
  iconLists: string[];
  /** Live demo / external URL. Leave empty (or equal to sourceCode) to render the demo button as disabled. */
  link?: string | null;
  /** Source repository URL. When empty, the "Source Code" button renders as disabled. */
  sourceCode?: string | null;
  /**
   * Device frame used by the detail-page carousel:
   * "web" → laptop frame (1 slide), "mobile" → phone-frame coverflow (3 visible).
   * Defaults to "mobile".
   */
  platform?: "web" | "mobile";
  /** Optional explicit platform label shown in metadata (e.g., "Android (Kotlin)"). */
  platformLabel?: string;
  /** Lifecycle status used to separate completed/deployed projects from active WIP builds. */
  status?: ProjectStatus;
  /** Completion percentage (0-100) for in-development projects. */
  progress?: number;
  /** Short note describing what is currently being built. */
  currentFocus?: string;
  /** Estimated release window (e.g., "Q1 2027"). */
  targetRelease?: string;
  role?: string;
  year?: string;
  overview?: string;
  highlights?: string[];
  /** Screenshots shown in the detail page carousel. Falls back to `img` when empty. */
  screenshots?: string[];
  /** Fallback tech topics shown when GitHub live data is unavailable. */
  tags?: string[];
  /** Optional pair of phone mockup images rendered on the right side of the card thumbnail. */
  thumbnailPhones?: string[];
  /** Optional Play Store / App Store URL. */
  storeUrl?: string | null;
  /** Optional direct APK / TestFlight download URL. */
  apkUrl?: string | null;
  /** Optional short demo video/GIF path (5-10s) rendered inside a device frame. */
  demoVideo?: string | null;
  /** Problem solving bisnis & aplikasi (2 kartu perbandingan Masalah vs Solusi). */
  problemSolving?: {
    icon?: "wallet" | "chart" | "clock" | "shield";
    title: string;
    problem: string;
    solution: string;
  }[];
  /** 3. Masalah & Solusi (STAR Method). */
  star?: {
    goal: string;
    technicalProblem: string;
  };
  /** 4. Pendekatan Teknis & Arsitektur. */
  architecture?: {
    codePattern: string;
    localStorage: string;
    networking: string;
    optimization: string;
  };
  /** 5. Tantangan Terbesar & Cara Mengatasinya. */
  biggestChallenge?: {
    problem: string;
    cause?: string;
    solution: string;
    codeSnippet?: string;
  };
  /** 6. Hasil & Metrik Performa. */
  results?: {
    stability: string;
    appSize: string;
    learnings: string;
    stabilityTag?: string;
    sizeBeforeLabel?: string;
    sizeAfterLabel?: string;
    sizeRatioPercent?: number;
  };
};

export const RECENT_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Social Story App – Android",
    des: "Aplikasi media sosial Android dengan arsitektur offline-first, geolokasi, dan praktik pengembangan Android modern.",
    img: "/projects/story-app/iMockup - iPhone 15 Pro Max (17).webp",
    iconLists: [
      "/skills/mobile/kotlin.svg",
      "/skills/mobile/android.svg",
      "/skills/mobile/JUnit.svg",
      "/skills/mobile/glide.png",
    ],
    link: "https://github.com/taufiqurrohman132/story-android",
    sourceCode: "https://github.com/taufiqurrohman132/story-android",
    platform: "mobile",
    platformLabel: "Android (Kotlin)",
    role: "Android Developer",
    year: "2025",
    overview:
      "Aplikasi berbagi cerita (social storytelling) untuk submission kelas Belajar Pengembangan Aplikasi Android Intermediate / Android Mahir Dicoding melalui beasiswa IDCamp. Pengguna dapat register, login, melihat daftar cerita, mengunggah foto dengan deskripsi (CameraX / Galeri), melihat peta lokasi cerita (Google Maps SDK), serta menikmati feed offline-first.",
    highlights: [
      "Feed cerita offline-first menggunakan Paging 3 + RemoteMediator dengan Room sebagai single source of truth",
      "Autentikasi berbasis token dengan validasi custom EditText dan manajemen sesi via DataStore",
      "Upload cerita dengan foto (CameraX / Galeri) serta peta cerita bergeotag (Google Maps SDK)",
      "Unit test (JUnit, Mockito) untuk layer data dan UI test (Espresso) untuk alur utama",
    ],
    screenshots: [
      "/projects/story-app/iMockup - iPhone 15 Pro Max (17).webp",
      "/projects/story-app/iMockup - iPhone 15 Pro Max (18).webp",
      "/projects/story-app/iMockup - iPhone 15 Pro Max (19).webp",
      "/projects/story-app/iMockup - iPhone 15 Pro Max (21).webp",
      "/projects/story-app/iMockup - iPhone 15 Pro Max (22).webp",
      "/projects/story-app/iMockup - iPhone 15 Pro Max (23).webp",
      "/projects/story-app/iMockup - iPhone 15 Pro Max (24).webp",
    ],
    thumbnailPhones: [
      "/projects/story-app/thumbnail/iMockup - iPhone 15 Pro Max (34).webp",
      "/projects/story-app/thumbnail/iMockup - iPhone 15 Pro Max (35).webp",
    ],
    tags: ["android", "kotlin", "offline-first", "mvvm"],
    star: {
      goal: "Membangun aplikasi media sosial berbagi cerita berbasis lokasi yang memungkinkan pengguna memotret, mengunggah, dan menjelajahi cerita secara real-time.",
      technicalProblem:
        "Feed berisi ratusan foto cerita beresolusi tinggi harus tetap mulus di-scroll tanpa memicu OutOfMemoryError (OOM), serta tetap dapat diakses saat koneksi internet terputus (offline-first).",
    },
    architecture: {
      codePattern: "MVVM dengan pemisahan layer UI, Repository, dan Data Source",
      localStorage: "Room Database + Paging 3 RemoteMediator untuk sinkronisasi cache offline-first",
      networking: "Retrofit + OkHttp Interceptor dengan token autentikasi otomatis",
      optimization: "Paging 3 lazy loading per halaman & Glide disk/memory caching untuk gambar",
    },
    biggestChallenge: {
      problem:
        "Daftar feed cerita sempat mengalami jank dan duplikasi item saat memuat halaman berikutnya setelah pengguna mengunggah cerita baru atau berpindah koneksi.",
      solution:
        "Mengimplementasikan RemoteMediator dengan RemoteKeys di Room dalam satu transaksi database serta DiffUtil pada PagingDataAdapter agar hanya item yang berubah yang dirender ulang.",
    },
    results: {
      stability: "Feed offline-first berjalan lancar dan lolos verifikasi UI Test (Espresso) serta JUnit.",
      appSize: "Ukuran build dioptimalkan dengan R8/ProGuard serta kompresi aset gambar sebelum upload.",
      learnings:
        "Mendalami Paging 3 RemoteMediator, manajemen izin kamera & lokasi Android 13+, serta pengujian IdlingResource.",
    },
  },
  // {
  //   id: 2,
  //   title: "Fintrack - Personal Finance App",
  //   des: "A personal finance tracking app with transaction management, categories, and analytics built using MVVM architecture.",
  //   img: "/projects/fintrack.png",
  //   iconLists: [
  //     "/skills/kotlin.png",
  //     "/skills/room.png",
  //     "/skills/datastore.png",
  //     "/skills/hilt.png",
  //     "/skills/android.png"
  //   ],
  //   link: "https://github.com/taufiqurrohman132/finance-tracker-android",
  //   sourceCode: "https://github.com/taufiqurrohman132/finance-tracker-android",
  // },
  {
    id: 3,
    title: "Event Discovery App",
    des: "Aplikasi Android yang menyajikan daftar event Dicoding terkini dengan navigasi tab, pencarian berfilter, favorit, tema gelap/terang, dan pengingat harian.",
    img: "/projects/dicoding-event-app/iMockup - iPhone 15 Pro Max (25).webp",
    iconLists: [
      "/skills/mobile/kotlin.svg",
      "/skills/mobile/Material_Design.svg",
      "/skills/mobile/android.svg",
      "/skills/mobile/glide.png",
    ],
    link: "https://github.com/taufiqurrohman132/dicoding-event-android",
    sourceCode: "https://github.com/taufiqurrohman132/dicoding-event-android",
    demoVideo: "/projects/dicoding-event-app/demo/demo-dicoding-event.mp4",
    platform: "mobile",
    platformLabel: "Android (Kotlin)",
    role: "Android Developer",
    year: "2025",
    overview:
      "Aplikasi Android untuk submission kelas Dicoding level Intermediate (IDCamp) yang menyajikan daftar event dari API Dicoding. Dibangun dengan Clean Architecture + MVVM dan Repository pattern menggunakan Kotlin, dilengkapi pencarian berfilter (All, Upcoming, Finished), penyimpanan favorit lokal dengan Room, pengingat harian WorkManager, serta preferensi tema via DataStore.",
    highlights: [
      "Bottom Navigation (Aktif/Upcoming, Selesai/Finished, Favorit) dengan Navigation Component",
      "Pencarian event dengan filter kategori (All, Upcoming, Finished) serta indikator loading & error handling",
      "Caching Retrofit + Room Database agar event yang sudah dimuat dan favorit tetap dapat dibuka saat offline",
      "Pengingat harian otomatis menggunakan WorkManager dan pengaturan tema gelap/terang via DataStore Preferences",
    ],
    screenshots: [
      "/projects/dicoding-event-app/iMockup - iPhone 15 Pro Max (25).webp",
      "/projects/dicoding-event-app/iMockup - iPhone 15 Pro Max (26).webp",
      "/projects/dicoding-event-app/iMockup - iPhone 15 Pro Max (27).webp",
      "/projects/dicoding-event-app/iMockup - iPhone 15 Pro Max (28).webp",
      "/projects/dicoding-event-app/iMockup - iPhone 15 Pro Max (29).webp",
      "/projects/dicoding-event-app/iMockup - iPhone 15 Pro Max (30).webp",
      "/projects/dicoding-event-app/iMockup - iPhone 15 Pro Max (31).webp",
      "/projects/dicoding-event-app/iMockup - iPhone 15 Pro Max (32).webp",
    ],
    thumbnailPhones: [
      "/projects/dicoding-event-app/thumbnail/iMockup - iPhone 15 Pro Max (20).webp",
      "/projects/dicoding-event-app/thumbnail/iMockup - iPhone 15 Pro Max (33).webp",
    ],
    tags: ["android", "kotlin", "retrofit", "room", "workmanager"],
    star: {
      goal: "Menyajikan daftar event Dicoding terkini beserta detail, daftar favorit, pencarian, dan pengingat harian dalam aplikasi Android yang responsif.",
      technicalProblem:
        "Event yang sudah pernah dimuat dan daftar favorit harus tetap dapat diakses saat tidak ada koneksi internet, serta perubahan konfigurasi (rotasi layar) tidak boleh menghilangkan state UI.",
    },
    architecture: {
      codePattern: "Clean Architecture + MVVM (ViewModel, LiveData, Repository Pattern) dengan XML + Material 3",
      localStorage: "Room Database untuk cache event & favorit, serta DataStore (Preferences) untuk pengaturan tema",
      networking: "Retrofit untuk mengambil data dari Dicoding Event API dengan penanganan loading & error koneksi",
      optimization: "WorkManager untuk notifikasi pengingat harian & Glide untuk pemuatan gambar banner event",
    },
    biggestChallenge: {
      problem:
        "Menjaga konsistensi state data event saat berpindah tab (Home, Upcoming, Finished, Favorite) serta memastikan data tetap tersedia ketika perangkat offline.",
      solution:
        "Menerapkan Repository pattern dengan caching Retrofit + Room sebagai sumber data lokal serta ViewModel + LiveData agar state bertahan saat rotasi layar.",
    },
    results: {
      stability: "Transisi antar tab navigasi berjalan mulus dengan penanganan error koneksi dan Inspect Code warning < 10.",
      appSize: "Dibangun dengan XML + Material 3, aset vektor, dan pemuatan gambar efisien menggunakan Glide.",
      learnings:
        "Mengimplementasikan MVVM + Repository pattern, Room Database, DataStore Preferences, dan penjadwalan WorkManager.",
    },
  },
  {
    id: 4,
    title: "Tasky Note – Aplikasi Todolist",
    des: "Aplikasi mobile Todo-List sederhana dalam format list interaktif. Dikembangkan untuk memenuhi submission akhir kelas Membuat Aplikasi Flutter untuk Pemula.",
    img: "/projects/tasky-note-app/iMockup - iPhone 15 Pro Max (14).webp",
    iconLists: [
      "/skills/mobile/Dart.svg",
      "/skills/mobile/Flutter.svg",
    ],
    link: "https://github.com/taufiqurrohman132/tasky-note-flutter",
    sourceCode: "https://github.com/taufiqurrohman132/tasky-note-flutter",
    platform: "mobile",
    platformLabel: "Android (Flutter)",
    role: "Flutter Developer",
    year: "2025",
    overview:
      "Tasky Note adalah aplikasi mobile Todo-List sederhana berbasis Flutter yang dikembangkan untuk memenuhi submission akhir kelas Membuat Aplikasi Flutter untuk Pemula (Dicoding), sekaligus sebagai portofolio awal untuk posisi Mobile Developer. Menyediakan halaman utama daftar tugas, halaman detail tugas, serta halaman tambah tugas dengan DatePicker dan TimePicker.",
    highlights: [
      "Halaman Utama dengan ListView.builder yang bersih, responsif, dan click handler ke halaman detail",
      "Halaman Detail menampilkan judul, deskripsi, tanggal, waktu, status, dan warna dengan SingleChildScrollView",
      "Halaman Add Todo dilengkapi TextField, DatePicker, TimePicker, pilihan warna & kategori, serta validasi input",
      "Struktur proyek Flutter yang rapi dengan pemisahan widget, model data, dan halaman",
    ],
    screenshots: [
      "/projects/tasky-note-app/iMockup - iPhone 15 Pro Max (14).webp",
      "/projects/tasky-note-app/iMockup - iPhone 15 Pro Max (15).webp",
      "/projects/tasky-note-app/iMockup - iPhone 15 Pro Max (16).webp",
    ],
    thumbnailPhones: [
      "/projects/tasky-note-app/thumbnail/iMockup - iPhone 15 Pro Max (36).webp",
      "/projects/tasky-note-app/thumbnail/iMockup - iPhone 15 Pro Max (37).webp",
    ],
    tags: ["flutter", "dart", "material-design"],
    star: {
      goal: "Menyediakan aplikasi pengelola daftar tugas harian yang ringan, cepat dibuka, dan mudah dipakai untuk mencatat aktivitas.",
      technicalProblem:
        "Menjaga state daftar tugas tetap sinkron saat pengguna menambah, mencentang selesai, atau menghapus item tanpa rebuild seluruh widget tree.",
    },
    architecture: {
      codePattern: "Modular Widget Tree dengan pemisahan State Management dan model data Dart",
      localStorage: "Penyimpanan lokal perangkat agar daftar tugas tetap bertahan saat aplikasi ditutup",
      networking: "Offline-only (tidak memerlukan koneksi internet untuk operasional harian)",
      optimization: "ListView.builder untuk lazy rendering daftar tugas & const widget untuk mencegah rebuild berlebih",
    },
    biggestChallenge: {
      problem:
        "Memastikan tampilan halaman detail dan form input tetap nyaman dibaca tanpa overflow pada ukuran layar kecil maupun saat orientasi layar diputar.",
      solution:
        "Membungkus konten detail dan form dengan SingleChildScrollView serta menggunakan ListView.builder pada daftar tugas utama agar tata letak tetap responsif.",
    },
    results: {
      stability: "Seluruh alur utama (daftar tugas, detail tugas, dan form tambah tugas dengan validasi) berjalan lancar.",
      appSize: "Build Flutter ringkas memanfaatkan widget Material bawaan dan aset lokal minimal.",
      learnings:
        "Menerapkan widget dasar Flutter (ListView.builder, SingleChildScrollView, DatePicker/TimePicker) serta navigasi antar halaman.",
    },
  },
  {
    id: 5,
    title: "Cafinity POS – Sistem Manajemen Kafe",
    des: "Aplikasi web Point of Sale (Kasir) dan Manajemen Cafe modern berbasis Laravel + React SPA: multi-role dashboard, Hold & Resume POS, Live Kitchen Queue, Recipe Costing (HPP), hingga kontrol akses Spatie RBAC.",
    img: "/projects/cafelion-web/02-dashboard-owner.webp",
    iconLists: [
      "/skills/react.png",
      "/skills/tailwind.png",
      "/skills/js.png",
      "/skills/mysql.png",
    ],
    link: "https://github.com/taufiqurrohman132/cafinity-pos-cafe",
    sourceCode: "https://github.com/taufiqurrohman132/cafinity-pos-cafe",
    demoVideo: "/projects/cafelion-web/demo/demo-cafelion-web.mp4",
    platform: "web",
    role: "Full-stack Web Developer",
    year: "2026",
    overview:
      "Cafinity POS adalah platform Point of Sale (Kasir) dan Manajemen Cafe modern berbasis web yang dibangun dengan arsitektur Laravel API Backend (Sanctum + Spatie RBAC) dan React SPA Frontend (React Router DOM v7, Axios, TailwindCSS v4, Chart.js). Dirancang untuk mendigitalisasi operasional harian kafe secara menyeluruh—mulai dari kasir (Hold & Resume, checkout, cetak struk), Live Kitchen Queue real-time, manajemen inventaris & stock opname, pengadaan barang (Purchase Order) via supplier, hingga Recipe Costing (HPP) dan analisis profitabilitas pada Multi-Role Dashboard (Owner, Admin, Cashier).",
    highlights: [
      "Multi-Role Dashboard (Owner, Admin, Cashier) dengan Chart.js: omzet harian, estimasi laba bersih, AOV, jam sibuk, & target harian",
      "Point of Sale (POS) lengkap dengan fitur Hold & Resume keranjang, kalkulator kembalian, cetak struk, Cancel & Refund",
      "Live Kitchen Queue real-time dengan transisi status (Pending → Preparing → Ready → Completed) dan indikator durasi persiapan",
      "Katalog Menu & Recipe Costing otomatis menghitung HPP per porsi dan analisis margin keuntungan",
      "Manajemen Inventaris dengan pengurangan stok otomatis berbasis resep, Low Stock Warning, Stock Opname, Supplier, & Purchase Order",
      "Keamanan & otorisasi granular dengan Laravel Sanctum, Spatie RBAC, Audit Log, serta ekspor laporan Excel & PDF",
    ],
    screenshots: [
      "/projects/cafelion-web/01-login.webp",
      "/projects/cafelion-web/02-dashboard-owner.webp",
      "/projects/cafelion-web/03-point-of-sale.webp",
      "/projects/cafelion-web/04-transactions.webp",
      "/projects/cafelion-web/05-kitchen-queue.webp",
      "/projects/cafelion-web/06-menu-catalog.webp",
      "/projects/cafelion-web/07-promo-bundling.webp",
      "/projects/cafelion-web/08-recipe-costing.webp",
      "/projects/cafelion-web/09-inventory.webp",
      "/projects/cafelion-web/10-purchase-order.webp",
      "/projects/cafelion-web/11-supplier.webp",
      "/projects/cafelion-web/12-reports.webp",
      "/projects/cafelion-web/13-user-directory.webp",
      "/projects/cafelion-web/14-roles-permissions.webp",
    ],
    tags: ["laravel", "react", "tailwindcss", "mysql", "pos"],
    star: {
      goal: "Mendigitalisasi operasional harian kafe dalam satu sistem web terpadu—mulai dari transaksi POS, antrean dapur real-time, inventaris bahan baku, hingga perhitungan HPP dan laporan laba.",
      technicalProblem:
        "Operasional kafe rawan mengalami antrean kasir macet, miskomunikasi struk kertas ke dapur, kebocoran stok bahan baku, dan kurangnya visibilitas HPP serta hak akses antar peran.",
    },
    architecture: {
      codePattern: "Laravel API Backend (19 API Controllers + Eloquent Models) & React SPA Frontend (React Router DOM v7 + AuthContext)",
      localStorage: "Database relasional (Eloquent) dengan Spatie Laravel Permission (RBAC) dan pencatatan Audit Log",
      networking: "REST API Laravel dilindungi middleware auth:sanctum, dikonsumsi via Axios dengan interceptor token otomatis",
      optimization: "TailwindCSS v4 + HSL design tokens, Chart.js untuk visualisasi metrik, dan modal fixed-height responsif",
    },
    biggestChallenge: {
      problem:
        "Menjaga konsistensi stok bahan baku, kalkulasi HPP saat harga bahan dari supplier berubah lewat PO, serta mencegah manipulasi transaksi seperti refund fiktif oleh staf.",
      solution:
        "Mengintegrasikan pemotongan stok otomatis berbasis resep + Inventory Log, kalkulasi ulang HPP otomatis saat penerimaan PO, serta pembatasan aksi sensitif via Spatie RBAC dan Audit Log.",
    },
    results: {
      stability: "19 API controller backend & halaman SPA terintegrasi (Dashboard, POS, Kitchen Queue, Menu/Recipe, Inventory, PO, Reports, RBAC).",
      appSize: "Seluruh aset pratinjau antarmuka dikompresi ke WebP dan dilengkapi dokumentasi desain sistem, ERD, serta flowchart.",
      learnings:
        "Merancang arsitektur Laravel Sanctum + React SPA, Spatie RBAC granular, kalkulator HPP otomatis, dan alur Hold & Resume POS.",
    },
  },
  {
    id: 6,
    title: "NexCash – Pelacak Keuangan Pribadi",
    des: "Aplikasi manajemen keuangan pribadi Android berbasis Jetpack Compose dan Material 3 untuk mencatat transaksi, anggaran berulang, multi-akun aset, dan statistik keuangan.",
    img: "/projects/monic-app/iMockup - iPhone 15 Pro Max (11).webp",
    iconLists: [
      "/skills/mobile/kotlin.svg",
      "/skills/mobile/jetpack-compose-logo.svg",
      "/skills/mobile/Material_Design.svg",
      "/skills/mobile/android.svg",
      "/skills/mobile/JUnit.svg",
    ],
    link: "https://github.com/taufiqurrohman132/nexcash-tracker-android",
    sourceCode: "https://github.com/taufiqurrohman132/nexcash-tracker-android",
    apkUrl: "https://github.com/taufiqurrohman132/nexcash-tracker-android/releases",
    demoVideo: "/projects/monic-app/demo/monic-demo.mp4",
    problemSolving: [
      {
        icon: "wallet",
        title: "Anggaran Bocor Tanpa Peringatan",
        problem:
          "Pengguna sering baru sadar pengeluaran melewati batas di akhir bulan karena saldo tersebar di banyak akun dan lupa membuat anggaran baru tiap periode.",
        solution:
          "Menyatukan pelacakan multi-akun (tunai, bank, e-wallet) dengan anggaran berulang otomatis (lazy period generation) dan pengingat ambang batas 80% serta 100%.",
      },
      {
        icon: "chart",
        title: "Pencatatan Tertunda Saat Offline",
        problem:
          "Aplikasi yang bergantung pada koneksi internet membuat pencatatan tertunda saat bepergian, sehingga transaksi harian terlewat dan analisis arus kas tidak akurat.",
        solution:
          "Dibangun offline-first dengan Room Database, kategori bertingkat, serta grafik Vico dan donut chart untuk melihat perbandingan pemasukan vs pengeluaran secara instan.",
      },
    ],
    platform: "mobile",
    platformLabel: "Android (Kotlin)",
    role: "Android Developer",
    year: "2026",
    overview:
      "NexCash (Monic) adalah aplikasi manajemen keuangan pribadi offline-first untuk Android yang dibangun dengan Kotlin, Jetpack Compose, dan Material 3 menggunakan arsitektur Clean Architecture + MVVM/MVI (UI → Domain → Data) dengan struktur modul feature-first. Membantu pengguna mencatat transaksi, mengelola multi-akun aset (tunai, tabungan, e-wallet), mengatur kategori bertingkat, memantau anggaran berulang, menjalankan transaksi recurring, serta melihat statistik keuangan lewat grafik Vico dan donut chart.",
    highlights: [
      "Clean Architecture + MVVM/MVI (StateFlow + Channel effect) dengan struktur feature-based, Hilt DI, dan Room (13 entity, migrasi manual)",
      "Dashboard ringkasan bulanan, grafik Vico, dan donut chart interaktif untuk perbandingan alokasi vs realisasi",
      "Manajemen multi-akun aset (tunai, tabungan, e-wallet) serta kategori & sub-kategori bertingkat dengan ikon dan warna kustom",
      "Anggaran berulang (lazy period generation) & transaksi recurring dengan WorkManager + Hilt untuk eksekusi background dan pengingat",
      "Anti double-click (rememberSingleClick), AppSnackbarHost seragam di seluruh layar, deteksi mata uang dari locale, dan unit test (JUnit 4, Mockito, Coroutines Test)",
    ],
    screenshots: [
      "/projects/monic-app/iMockup - iPhone 15 Pro Max (11).webp",
      "/projects/monic-app/iMockup - iPhone 15 Pro Max (5).webp",
      "/projects/monic-app/iMockup - iPhone 15 Pro Max (6).webp",
      "/projects/monic-app/iMockup - iPhone 15 Pro Max (7).webp",
      "/projects/monic-app/iMockup - iPhone 15 Pro Max (8).webp",
      "/projects/monic-app/iMockup - iPhone 15 Pro Max (9).webp",
      "/projects/monic-app/iMockup - iPhone 15 Pro Max (10) - Copy.webp",
    ],
    thumbnailPhones: [
      "/projects/monic-app/thumbnail/iMockup - iPhone 15 Pro Max (3).webp",
      "/projects/monic-app/thumbnail/iMockup - iPhone 15 Pro Max (4).webp",
    ],
    tags: [
      "android",
      "kotlin",
      "jetpack-compose",
      "material-3",
      "mvvm",
      "clean-architecture",
      "room",
      "hilt",
    ],
    star: {
      goal: "Aplikasi Android untuk mencatat keuangan harian dan memantau anggaran bulanan, bahkan tanpa internet.",
      technicalProblem:
        "Saldo multi-akun, kategori bertingkat, dan anggaran berulang harus tetap akurat dan instan tanpa internet, termasuk di perangkat dengan RAM terbatas.",
    },
    architecture: {
      codePattern: "Clean Architecture + MVVM (UI → Domain → Data) dengan struktur modul feature-first & Hilt DI",
      localStorage: "Room Database (SQLite) + StateFlow sebagai single source of truth untuk data keuangan offline-first",
      networking: "Belum memakai API. Arsitektur disiapkan untuk Retrofit/Ktor.",
      optimization: "Lazy period generation untuk anggaran berulang, Compose stable state, dan grafik Vico yang ringan",
    },
    biggestChallenge: {
      problem:
        "Saat transaksi baru masuk, layar dashboard sempat terasa berat karena statistik pengeluaran, grafik donut, dan progres anggaran dihitung ulang bersamaan.",
      cause:
        "Agregasi data masih berjalan berulang di lapisan UI/state tanpa memoize, sehingga satu perubahan transaksi memicu recomposition berlebih pada komponen dashboard.",
      solution:
        "Memindahkan agregasi ke query Room reaktif + UseCase di Domain layer dengan StateFlow ter-memoize sehingga UI Compose hanya melakukan recomposition pada komponen yang datanya berubah.",
    },
    results: {
      stability: "Logika bisnis utama diuji dengan unit test (JUnit 4, Mockito, Coroutines Test).",
      stabilityTag: "Unit Tested",
      appSize: "Build rilis dikonfigurasi dengan ProGuard/R8 shrinking serta aset vektor SVG/Material 3.",
      sizeAfterLabel: "R8 + Vector",
      sizeRatioPercent: 38,
      learnings:
        "Menerapkan Clean Architecture feature-first di Jetpack Compose, Vico charts, serta lazy period generation untuk anggaran.",
    },
  },
  // =========================================================================
  // FAKE / PLACEHOLDER IN-DEVELOPMENT PROJECTS (ganti dengan projek asli nanti)
  // =========================================================================
  /*
  {
    id: 7,
    title: "FinPulse AI – Pemindai Struk Cerdas",
    des: "Aplikasi Android pendamping dengan OCR on-device dan ML Kit untuk memindai struk belanja, mengkategorikan pengeluaran otomatis, dan mendeteksi anomali belanja bulanan.",
    img: "/projects/project-1.webp",
    iconLists: [
      "/skills/mobile/kotlin.svg",
      "/skills/mobile/jetpack-compose-logo.svg",
      "/skills/mobile/Material_Design.svg",
      "/skills/mobile/firebase.svg",
    ],
    link: null,
    sourceCode: null,
    platform: "mobile",
    status: "in-development",
    progress: 65,
    currentFocus: "Melatih parser struk on-device & layer sinkronisasi Room",
    targetRelease: "Q1 2027",
    role: "Android Developer",
    year: "2026 – Sekarang",
    overview:
      "Projek placeholder: FinPulse AI mengeksplorasi pemindaian struk langsung di perangkat menggunakan CameraX dan ML Kit Text Recognition agar pengguna dapat mencatat pengeluaran dalam satu ketukan tanpa mengunggah foto keuangan sensitif ke cloud.",
    highlights: [
      "Viewfinder CameraX dengan deteksi tepi struk otomatis (dalam pengerjaan)",
      "Database Room offline-first dengan cadangan lokal terenkripsi",
      "Layout adaptif Material 3 dengan pewarnaan dinamis",
      "Rencana: Peringatan anomali pengeluaran berbasis heuristik on-device",
    ],
    screenshots: ["/projects/project-1.webp"],
    tags: ["android", "kotlin", "jetpack-compose", "ml-kit", "wip"],
    star: {
      goal: "Memungkinkan pengguna mencatat pengeluaran cukup dengan memindai struk belanja secara instan langsung di perangkat tanpa mengunggah foto sensitif ke cloud.",
      technicalProblem:
        "Ekstraksi teks OCR dari struk fisik yang sering buram atau terlipat harus berjalan cepat secara on-device dengan konsumsi memori kamera yang aman.",
    },
    architecture: {
      codePattern: "MVVM + Clean Architecture dengan Jetpack Compose & Material 3",
      localStorage: "Room Database offline-first dengan rencana cadangan lokal terenkripsi",
      networking: "On-device ML Kit Text Recognition (tanpa ketergantungan API eksternal untuk OCR)",
      optimization: "CameraX ImageAnalysis dengan downscaling frame sebelum diproses ML Kit",
    },
    biggestChallenge: {
      problem:
        "Format tata letak struk belanja di Indonesia sangat bervariasi sehingga parsing total harga dan nama item sering meleset.",
      solution:
        "Membangun parser heuristik berbasis pola baris & kata kunci nominal (Total, Tunai, Kembalian) yang terus dilatih dari sampel struk lokal.",
    },
    results: {
      stability: "Tahap pengembangan aktif (65%) — viewfinder CameraX dan pipeline OCR dasar sudah berjalan.",
      appSize: "Memanfaatkan model ML Kit on-device yang ringan agar tidak membengkakkan ukuran APK.",
      learnings:
        "Integrasi CameraX dengan Jetpack Compose serta perancangan parser teks struk on-device.",
    },
  },
  {
    id: 8,
    title: "DevTrack – Pendamping Sprint & Kebiasaan",
    des: "Aplikasi web produktivitas developer yang menggabungkan streak kebiasaan ngoding harian, sesi fokus Pomodoro, dan pencapaian commit GitHub.",
    img: "/projects/project-2.webp",
    iconLists: [
      "/skills/next.png",
      "/skills/ts.png",
      "/skills/tailwind.png",
    ],
    link: null,
    sourceCode: null,
    platform: "web",
    status: "in-development",
    progress: 35,
    currentFocus: "Membangun timeline sprint interaktif & sinkronisasi webhook GitHub",
    targetRelease: "Q2 2027",
    role: "Full-stack Developer",
    year: "2026 – Sekarang",
    overview:
      "Projek placeholder: DevTrack adalah ruang kerja produktivitas pribadi bagi solo developer untuk menghubungkan blok fokus harian dengan milestone repositori yang nyata dan retrospektif mingguan.",
    highlights: [
      "Arsitektur App Router + Server Actions dengan TypeScript ketat",
      "Timer Pomodoro yang dapat dikustomisasi (dalam pengerjaan)",
      "Rencana: Ringkasan mingguan otomatis dari aktivitas commit GitHub",
    ],
    screenshots: ["/projects/project-2.webp"],
    tags: ["nextjs", "typescript", "tailwind", "productivity", "wip"],
    star: {
      goal: "Menghubungkan sesi fokus harian (Pomodoro) developer dengan milestone sprint dan aktivitas commit GitHub dalam satu dashboard.",
      technicalProblem:
        "Menyinkronkan timer real-time di sisi klien dengan data webhook/API GitHub tanpa membuat UI terasa berat atau kehilangan progres sesi.",
    },
    architecture: {
      codePattern: "Next.js App Router + Server Actions dengan TypeScript ketat",
      localStorage: "State timer persisten di browser + sinkronisasi database untuk riwayat sprint",
      networking: "GitHub REST/Webhook API untuk menarik ringkasan commit mingguan",
      optimization: "Server Components untuk data statistik & minimalisasi bundle JavaScript di klien",
    },
    biggestChallenge: {
      problem:
        "Timer Pomodoro berbasis setInterval di browser sering melenceng saat tab tidak aktif (background throttling).",
      solution:
        "Menghitung sisa waktu berdasarkan selisih timestamp (Date.now()) terhadap waktu target selesai sehingga timer tetap akurat meski tab berpindah.",
    },
    results: {
      stability: "Tahap pengembangan aktif (35%) — fondasi App Router dan komponen timer inti sedang dibangun.",
      appSize: "Arsitektur Server Components menjaga payload klien tetap minimal.",
      learnings:
        "Mengelola akurasi timer di browser serta integrasi webhook aktivitas GitHub.",
    },
  },
  */
];

export const getProjectById = (
  id: string | number
): Project | undefined =>
  RECENT_PROJECTS.find((project) => String(project.id) === String(id));

/** Images for the detail carousel — falls back to the project thumbnail. */
export const getScreenshots = (project: Project): string[] =>
  project.screenshots && project.screenshots.length > 0
    ? project.screenshots
    : [project.img];

export const PROJECTS = [
  {
    title: "Modern Next.js 14 Portfolio",
    description:
      'Embark on a journey through my professional evolution with the "Modern Next.js Portfolio" - a dynamic showcase of my skills, experiences, and passion for web development. Crafted with precision and powered by Next.js, this portfolio is more than just a static display; it\'s an immersive experience that reflects the cutting edge of modern web technologies.',
    image: "/projects/project-1.webp",
    link: "https://example.com",
  },
  {
    title: "Interactive Cards Portfolio",
    description:
      'Step into the extraordinary world of my professional journey through the "Interactive Cards Portfolio" - an innovative and visually captivating platform that redefines the traditional portfolio experience. Ditching the conventional static layout, this portfolio leverages interactive cards to showcase my skills, projects, and personality in an engaging and dynamic manner.',
    image: "/projects/project-2.webp",
    link: "https://example.com",
  },
  {
    title: "Space Themed Website",
    description:
      'Embark on an interstellar journey with my "Space Themed Website", a mesmerizing space-themed website that invites you to explore the cosmic wonders beyond our world. Immerse yourself in an awe-inspiring digital experience that blends cutting-edge design with the mysteries of the universe.',
    image: "/projects/project-3.webp",
    link: "https://example.com",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Tautan",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/taufiqurrohman132",
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://linkedin.com/in/taufiqurrohman132",
      },
      {
        name: "Instagram",
        icon: RxInstagramLogo,
        link: "https://instagram.com/taufiqurrohman.tr",
      },
    ],
  },
  {
    title: "Navigasi",
    data: [
      {
        name: "Tentang Saya",
        icon: null,
        link: "/#about",
      },
      {
        name: "Projek",
        icon: null,
        link: "/#projects",
      },
      {
        name: "Sertifikat",
        icon: null,
        link: "/#certificates",
      },
    ],
  },
  {
    title: "Kontak",
    data: [
      {
        name: "Hubungi Saya",
        icon: null,
        link: "mailto:taufiqurrohman132132@gmail.com",
      },
    ],
  },
] as const;
export const CERTIFICATES = [
  {
    id: 1,
    title: "Menjadi Android Developer Mahir",
    issuer: "IDCamp 2024 (Indosat Ooredoo Hutchison)",
    date: "2025",
    credentialId: "IDCamp-Android-Mahir",
    link: "https://drive.google.com/file/d/1Tidye3YV7P4VQSpzAHFDYa5dScS2TzLZ/view?usp=drive_link",
    tags: ["Android", "Kotlin", "Clean Architecture", "Hilt"],
    icon: "/company/idcamp.jpg",
    image: "/certificate/IDCamp Android Mahir.png",
  },
  {
    id: 2,
    title: "Menjadi Android Developer Menengah",
    issuer: "IDCamp 2024 (Indosat Ooredoo Hutchison)",
    date: "2025",
    credentialId: "IDCamp-Android-Menengah",
    link: "https://drive.google.com/file/d/1djHOpXiHbWWNfpv2dlHMDxaBaIQZyIkH/view?usp=drive_link",
    tags: ["Android", "Kotlin", "Modern Android Development"],
    icon: "/company/idcamp.jpg",
    image: "/certificate/IDCamp Android Menengah.png",
  },
  {
    id: 3,
    title: "Belajar Pengembangan Aplikasi Android Intermediate",
    issuer: "Dicoding Indonesia",
    date: "Mar 2025",
    credentialId: "1OP8J015LPQK",
    link: "https://www.dicoding.com/certificates/1OP8J015LPQK",
    tags: ["Android", "Kotlin", "MVVM", "Retrofit"],
    icon: "/company/dicoding.jpg",
    image: "/certificate/android-intermediate.png",
  },
  {
    id: 4,
    title: "Belajar Fundamental Aplikasi Android",
    issuer: "Dicoding Indonesia",
    date: "Feb 2025",
    credentialId: "QLZ935KM7Z5D",
    link: "https://www.dicoding.com/certificates/QLZ935KM7Z5D",
    tags: ["Android", "Kotlin", "Architecture Component"],
    icon: "/company/dicoding.jpg",
    image: "/certificate/android-fundamental.png",
  },
  {
    id: 5,
    title: "Memulai Pemrograman dengan Kotlin",
    issuer: "Dicoding Indonesia",
    date: "Jan 2025",
    credentialId: "53XEQL6DVXRN",
    link: "https://www.dicoding.com/certificates/53XEQL6DVXRN",
    tags: ["Kotlin", "OOP", "Functional Programming"],
    icon: "/company/dicoding.jpg",
    image: "/certificate/kotlin.png",
  },
  {
    id: 6,
    title: "Belajar Prinsip Pemrograman SOLID",
    issuer: "Dicoding Indonesia",
    date: "Dec 2024",
    credentialId: "MEPJQDGOLX3V",
    link: "https://www.dicoding.com/certificates/MEPJQDGOLX3V",
    tags: ["SOLID", "Clean Code", "Design Patterns"],
    icon: "/company/dicoding.jpg",
    image: "/certificate/solid.png",
  },
  {
    id: 7,
    title: "Memulai Pemrograman dengan Dart",
    issuer: "Dicoding Indonesia",
    date: "Oct 2024",
    credentialId: "1OP8JMOKVPQK",
    link: "https://www.dicoding.com/certificates/1OP8JMOKVPQK",
    tags: ["Dart", "Programming", "Logic"],
    icon: "/company/dicoding.jpg",
    image: "/certificate/dart.png",
  },
  {
    id: 8,
    title: "Belajar Dasar Flutter",
    issuer: "Dicoding Indonesia",
    date: "2024",
    credentialId: "QLZ96YEWMZ5D",
    link: "https://www.dicoding.com/certificates/QLZ96YEWMZ5D",
    tags: ["Flutter", "Mobile", "UI/UX"],
    icon: "/company/dicoding.jpg",
    image: "/certificate/flutter-pemula.png",
  },
  {
    id: 9,
    title: "Belajar Dasar SQL",
    issuer: "Dicoding Indonesia",
    date: "2024",
    credentialId: "JMZVEW763PN9",
    link: "https://www.dicoding.com/certificates/JMZVEW763PN9",
    tags: ["SQL", "Database", "Query"],
    icon: "/company/dicoding.jpg",
    image: "/certificate/sql.png",
  },
] as const;

export const NAV_LINKS = [
  {
    title: "Tentang Saya",
    link: "/#about-me",
  },
  {
    title: "Keahlian",
    link: "/#skills",
  },
  {
    title: "Projek",
    link: "/#projects",
  },
  {
    title: "Sertifikat",
    link: "/#certificates",
  },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/sanidhyy/space-portfolio",
};
