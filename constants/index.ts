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
      "Membangun aplikasi monitoring latensi jaringan menggunakan Kotlin dengan **Room Database (CRUD)**, arsitektur **MVVM**, dan **Repository pattern** yang menampilkan waktu respons beberapa URL setiap 5 detik.",
      "Mengintegrasikan **Firebase Remote Config** dan **FCM** untuk konfigurasi dinamis serta **push notification**.",
      "Mempelajari **WebView SSL Pinning**, penanganan **mode offline**, dan pengisian form otomatis berbasis **NFC** melalui tugas pelatihan internal.",
    ],
  },
  {
    title: "Awardee Beasiswa Android Developer (Level Menengah & Mahir)",
    company_name: "IDCamp (Indosat × Dicoding)",
    icon: idcamp,
    iconBg: "#383E56",
    date: "Okt 2024 – Sep 2025",
    points: [
      "Meraih beasiswa **IDCamp Android Developer Awardee** level **Menengah** (Jan 2025) dan level **Mahir** (Mei 2025), serta menyelesaikan sertifikasi Dicoding (Dasar Android, Menengah, SOLID, dan SQL).",
      "Mengembangkan **Social Story App** dengan feed cerita **offline-first** (Paging 3 + RemoteMediator + Room sebagai single source of truth), **autentikasi berbasis token**, upload gambar (**CameraX**), peta (**Google Maps SDK**), serta **unit test** dan **UI test Espresso**.",
      "Membangun **Event Discovery App** dengan fitur pencarian, favorit, notifikasi harian **WorkManager**, dan **caching Retrofit + Room** agar event yang sudah dimuat tetap dapat dibuka tanpa jaringan.",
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
    problem?: string;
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
    /** Optional per-project card titles: [codePattern, localStorage, networking, optimization]. */
    labels?: [string, string, string, string];
    /** Optional custom layer flow for the diagram (top to bottom). */
    flow?: { name: string; sub: string }[];
    /** Optional data sources shown under the layer flow. */
    dataSources?: { name: string; sub: string }[];
  };
  /** 5. Tantangan Terbesar & Cara Mengatasinya. */
  biggestChallenge?: {
    problem: string;
    cause?: string;
    solution: string;
    result?: string;
    codeSnippet?: string;
  };
  /** 6. Hasil & Metrik Performa. */
  results?: {
    stability: string;
    appSize: string;
    learnings: string;
    stabilityTag?: string;
    /** Optional custom label for the stability slot (default: "Stabilitas"). */
    stabilityLabel?: string;
    /** Optional scope note; replaces the size slot when provided (no bar). */
    scope?: { label: string; tag: string; note: string };
    sizeBeforeLabel?: string;
    sizeAfterLabel?: string;
    sizeRatioPercent?: number;
    /** Optional performance metric; replaces the size slot when provided. */
    performance?: {
      label: string;
      before: string;
      after: string;
      note: string;
      ratioPercent: number;
    };
  };
};

export const RECENT_PROJECTS: Project[] = [
  {
    id: 1,
    title: "StoryApp – Aplikasi Berbagi Cerita",
    des: "Aplikasi Android untuk berbagi cerita berupa foto, deskripsi, dan lokasi. Mendukung autentikasi, daftar cerita dengan infinite scroll dan cache offline (Paging 3 + RemoteMediator), peta lokasi cerita, widget layar utama, dan 7 bahasa. Dibangun dengan Kotlin dan MVVM.",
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
    platformLabel: "Android (Kotlin, XML + Material)",
    problemSolving: [
      {
        icon: "wallet",
        title: "Daftar Cerita Berat & Putus Saat Koneksi Lemah",
        problem:
          "Memuat seluruh cerita sekaligus menghabiskan data dan memori, dan daftar kosong saat koneksi putus.",
        solution:
          "Paging 3 dengan RemoteMediator. Cerita dimuat per halaman dari API dan disimpan ke Room (beserta remote keys) sehingga daftar tetap tampil dari cache, ada loading state di footer, dan data baru muncul paling atas.",
      },
      {
        icon: "chart",
        title: "Berbagi Cerita Terhambat Foto Besar & Konteks Lokasi",
        problem:
          "Foto kamera berukuran besar membuat unggahan lambat atau gagal, dan cerita tanpa lokasi kehilangan konteks.",
        solution:
          "Foto dari kamera/galeri dikompres otomatis (target ≤ 1 MB) sebelum diunggah multipart, dengan opsi menyertakan lokasi (lat/lon). Cerita berlokasi ditampilkan sebagai marker di Google Maps dengan custom balloon marker.",
      },
      {
        icon: "clock",
        title: "Akses Cepat Tanpa Membuka Aplikasi",
        solution:
          "Stack Widget di home screen menampilkan cerita terbaru, dengan sesi login tersimpan di DataStore (auto-login dan logout menghapus token), serta pilihan 7 bahasa (en, es, fr, ja, ar, jv, dan bawaan) lewat bottom sheet.",
      },
    ],
    role: "Android Developer",
    year: "Jul 2025 – Sep 2025",
    overview:
      "Aplikasi Android untuk berbagi cerita berupa foto, deskripsi, dan lokasi. Mendukung autentikasi, daftar cerita dengan infinite scroll dan cache offline (Paging 3 + RemoteMediator), peta lokasi cerita, widget layar utama, dan 7 bahasa. Dibangun dengan Kotlin dan MVVM.",
    highlights: [
      "Daftar cerita infinite scroll dengan Paging 3 + RemoteMediator dan Room sebagai single source of truth",
      "Autentikasi berbasis token dengan sesi tersimpan di DataStore",
      "Upload foto (kamera/galeri) dengan kompresi otomatis serta peta cerita bergeotag (Google Maps)",
      "Widget layar utama dan 7 bahasa runtime",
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
    tags: ["android", "kotlin", "paging3", "room", "retrofit", "google-maps", "datastore", "espresso"],
    star: {
      goal: "Membangun aplikasi media sosial berbagi cerita berbasis lokasi yang memungkinkan pengguna memotret, mengunggah, dan menjelajahi cerita secara real-time.",
      technicalProblem:
        "Feed berisi ratusan foto cerita beresolusi tinggi harus tetap mulus di-scroll tanpa memicu OutOfMemoryError (OOM), serta tetap dapat diakses saat koneksi internet terputus (offline-first).",
    },
    architecture: {
      codePattern:
        "MVVM + Repository Pattern dengan DI manual dan ViewModel Factory, dipisah ke ui / data (remote, local, paging, repository, di) / utils.",
      localStorage:
        "RemoteMediator mengisi Room dalam satu withTransaction (hapus lama + simpan data + remote keys), dan Room menjadi single source of truth untuk PagingSource.",
      networking:
        "Retrofit + OkHttp, AuthInterceptor otomatis menyisipkan token, parsing pesan error dari server, dan API key Maps lewat Secrets Gradle Plugin (bukan hardcode).",
      optimization:
        "Custom View (GradientRingView, input dengan error manual), App Widget dengan RemoteViewsFactory, Google Maps + FusedLocation, CameraX/galeri, Lingver untuk ganti bahasa runtime, serta animasi dan shared element.",
      labels: ["Arsitektur Kode", "Paging & Offline", "Networking & Keamanan", "UI & Fitur Android"],
      flow: [
        { name: "UI Layer", sub: "Activity / Fragment, ViewBinding, Custom View" },
        { name: "ViewModel", sub: "LiveData / StateFlow + Resource state" },
        { name: "Repository (UserRepository, singleton)", sub: "Injection (manual DI)" },
        { name: "Pager + StoryRemoteMediator", sub: "REFRESH / PREPEND / APPEND" },
      ],
      dataSources: [
        { name: "Remote: Retrofit + OkHttp", sub: "AuthInterceptor (Bearer token)" },
        { name: "Local: Room + DataStore", sub: "StoryEntity, RemoteKeys, sesi" },
      ],
    },
    biggestChallenge: {
      problem:
        "Daftar cerita harus bisa di-scroll tanpa batas dan tetap tampil saat offline, tetapi data dari API dan database bisa tidak sinkron (halaman ganda atau terlewat saat refresh).",
      cause:
        "Halaman API (page/size) tidak dikenal oleh Room. Tanpa pelacakan halaman per item, Paging tidak tahu halaman mana yang harus dimuat berikutnya setelah refresh atau proses ditutup.",
      solution:
        "Menyimpan RemoteKeys (prev/next page) untuk tiap cerita dan memakai RemoteMediator dengan getRemoteKeyClosestToCurrentPosition, sehingga REFRESH melanjutkan dari posisi terakhir. Penulisan data dibungkus transaksi agar atomik.",
    },
    results: {
      stabilityTag: "Teruji",
      stability:
        "Unit test ViewModel Paging (data tidak null, jumlah dan item pertama sesuai, kasus kosong) dengan AsyncPagingDataDiffer, ditambah UI test Espresso untuk login/logout dan tambah cerita (sukses dan validasi kosong) dengan IdlingResource.",
      scope: {
        label: "Cakupan Fitur",
        tag: "Satu Aplikasi Lengkap",
        note: "Auth, list, detail, upload kamera/galeri, peta, widget, dan 7 bahasa dalam satu aplikasi.",
      },
      appSize: "",
      learnings:
        "Paging 3 dengan RemoteMediator dan Room, Google Maps + lokasi, App Widget, kompresi gambar untuk upload, lokalisasi runtime, serta menguji Paging dengan fake PagingData.",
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
    title: "Dicoding Event – Aplikasi Katalog Event",
    des: "Aplikasi Android untuk menjelajahi event Dicoding dari REST API, dengan cache offline (Room), favorit, pencarian dengan filter dan riwayat, tema terang/gelap, dan pengingat harian event terdekat. Dibangun dengan Kotlin, MVVM, dan Repository Pattern.",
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
    platformLabel: "Android (Kotlin, XML + Material 3)",
    problemSolving: [
      {
        icon: "wallet",
        title: "Daftar Event Hilang Saat Koneksi Buruk",
        problem:
          "Aplikasi katalog yang hanya bergantung pada jaringan menampilkan layar kosong atau error saat sinyal lemah, padahal pengguna hanya ingin melihat daftar yang sudah pernah dibuka.",
        solution:
          "Pola cache-then-network. Data dari API disimpan ke Room, UI selalu mengamati database sebagai sumber data, dan state Loading / Success / Empty / Error / ErrorConnection ditangani lewat Resource sealed class dengan pesan error per kode HTTP.",
      },
      {
        icon: "clock",
        title: "Event Terlewat & Favorit Hilang Saat Refresh",
        problem:
          "Pengguna lupa event yang akan datang, dan menandai favorit bisa tertimpa saat data di-refresh dari server.",
        solution:
          "Pengingat harian dengan WorkManager (periodik 1 hari, hanya saat ada koneksi, tidak mengirim ulang di hari yang sama) menampilkan event terdekat. Status favorit dibaca dari database sebelum data lama diganti, sehingga bookmark tetap terjaga setelah sinkronisasi.",
      },
      {
        icon: "chart",
        title: "Mencari Event Terasa Lambat & Repetitif",
        solution:
          "Pencarian dengan filter status (semua/aktif/selesai), riwayat pencarian, pembatalan job pencarian sebelumnya (job?.cancel()), dan fallback ke cache saat koneksi putus.",
      },
    ],
    role: "Android Developer",
    year: "Feb 2025 – Mei 2025",
    overview:
      "Aplikasi Android untuk menjelajahi event Dicoding dari REST API, dengan cache offline (Room), favorit, pencarian dengan filter dan riwayat, tema terang/gelap, dan pengingat harian event terdekat. Dibangun dengan Kotlin, MVVM, dan Repository Pattern.",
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
    tags: ["android", "kotlin", "mvvm", "retrofit", "room", "workmanager", "datastore", "material-design"],
    star: {
      goal: "Menyajikan daftar event Dicoding terkini beserta detail, daftar favorit, pencarian, dan pengingat harian dalam aplikasi Android yang responsif.",
      technicalProblem:
        "Event yang sudah pernah dimuat dan daftar favorit harus tetap dapat diakses saat tidak ada koneksi internet, serta perubahan konfigurasi (rotasi layar) tidak boleh menghilangkan state UI.",
    },
    architecture: {
      codePattern:
        "MVVM + Repository Pattern dengan Dependency Injection manual (Injection + ViewModel Factory), dipisah ke package ui / data (remote, local, repository, di) / background / utils.",
      localStorage:
        "Room (entity event + favorit, query reaktif LiveData), DataStore untuk tema, SharedPreferences untuk riwayat pencarian.",
      networking:
        "Retrofit + Gson + OkHttp dengan suspend function. Logging interceptor hanya aktif di mode debug, dan base URL dikelola lewat BuildConfig.",
      optimization:
        "WorkManager periodik dengan constraint jaringan, notifikasi lewat NotificationHelper, NetworkCallback untuk memantau koneksi, serta shimmer dan Lottie sebagai indikator loading.",
      labels: ["Arsitektur Kode", "Local Storage & Offline", "Networking & API", "Background & UX"],
      flow: [
        { name: "UI Layer", sub: "Activity / Fragment, ViewBinding, Navigation Component" },
        { name: "ViewModel", sub: "LiveData + Resource state" },
        { name: "Repository (singleton)", sub: "Injection (manual DI)" },
        { name: "WorkManager (EventWorker)", sub: "→ NotificationHelper" },
      ],
      dataSources: [
        { name: "Remote: Retrofit + OkHttp", sub: "ApiService" },
        { name: "Local: Room", sub: "EventDao, FavoritEventDao, DataStore, SharedPreferences" },
      ],
    },
    biggestChallenge: {
      problem:
        "Satu layar harus menangani banyak kondisi sekaligus: loading, data kosong, gagal koneksi, error server, dan data lama dari cache, tanpa membuat tampilan berkedip atau menimpa favorit.",
      cause:
        "Data bisa datang dari dua sumber (API dan Room) dengan waktu berbeda. Saat refresh, data lama dihapus dan diganti, sehingga status bookmark berisiko hilang, dan error jaringan tidak boleh mengosongkan daftar yang sudah ada.",
      solution:
        "Repository mengambil API → menyalin status favorit dari database → mengganti data per kategori → UI mengamati LiveData dari Room. Error jaringan hanya dikirim sebagai state, sementara data cache tetap ditampilkan jika ada.",
    },
    results: {
      stabilityLabel: "Fungsionalitas",
      stabilityTag: "Alur Lengkap",
      stability:
        "Alur lengkap: Home (carousel), Upcoming, Finished, Detail, Favorit, Pencarian dengan filter, Pengaturan (tema dan pengingat), dan rotasi layar yang menjaga data lewat ViewModel.",
      scope: {
        label: "Offline & Error Handling",
        tag: "Cache + Error Spesifik",
        note: "Cache lokal dan pesan error spesifik per kondisi (koneksi, 400/403/404/408/500/503, tak terduga).",
      },
      appSize: "",
      learnings:
        "Menerapkan MVVM + Repository dengan sumber data ganda (Retrofit + Room), mengelola state UI dengan sealed class Resource, WorkManager untuk tugas terjadwal, dan DataStore untuk preferensi.",
    },
  },
  {
    id: 5,
    title: "Cafinity POS – Sistem Manajemen Kafe",
    des: "Aplikasi web Point of Sale dan manajemen kafe berbasis Laravel dan React untuk transaksi kasir, antrean dapur, inventori berbasis resep, pengadaan barang (PO), dan analisis laba (HPP).",
    img: "/projects/cafelion-web/02-dashboard-owner.webp",
    iconLists: [
      "/skills/laravel.svg",
      "/skills/php.svg",
      "/skills/react.png",
      "/skills/tailwind.png",
      "/skills/js.png",
      "/skills/mysql.png",
      "/skills/redis.svg",
    ],
    link: "https://github.com/taufiqurrohman132/cafinity-pos-cafe",
    sourceCode: "https://github.com/taufiqurrohman132/cafinity-pos-cafe",
    demoVideo: "/projects/cafelion-web/demo/demo-cafelion-web.mp4",
    platform: "web",
    platformLabel: "Web (Laravel + React SPA)",
    problemSolving: [
      {
        icon: "clock",
        title: "Antrean Kasir Macet & Pesanan Tertukar ke Dapur",
        problem:
          "Saat ramai, transaksi tertahan karena pelanggan belum siap membayar. Struk kertas ke dapur juga mudah hilang atau terselip, sehingga urutan masak berantakan.",
        solution:
          "Fitur Hold & Resume menyimpan keranjang sementara tanpa input ulang. Setiap checkout otomatis membuat tiket di antrean dapur digital (Pending → Preparing → Ready → Completed) lengkap dengan durasi masak dan penanda pesanan terlambat.",
      },
      {
        icon: "chart",
        title: "Stok Habis Mendadak & Harga Jual Tanpa Dasar",
        problem:
          "Bahan baku habis di tengah jam sibuk, dan pemilik menentukan harga tanpa tahu biaya riil per porsi.",
        solution:
          "Setiap penjualan mengurangi stok otomatis sesuai gramasi resep dan tercatat di Inventory Log. Modul Recipe Costing menghitung HPP per porsi, sehingga dashboard owner menampilkan estimasi laba dan margin. Notifikasi dikirim saat stok menyentuh batas minimum.",
      },
    ],
    role: "Full-stack Developer",
    year: "Mei 2026 – Jun 2026",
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
    tags: ["laravel", "react", "php", "mysql", "redis", "rest-api", "multi-tenant", "rbac"],
    star: {
      goal: "Mendigitalisasi operasional harian kafe dalam satu sistem web terpadu—mulai dari transaksi POS, antrean dapur real-time, inventaris bahan baku, hingga perhitungan HPP dan laporan laba.",
      technicalProblem:
        "Operasional kafe rawan mengalami antrean kasir macet, miskomunikasi struk kertas ke dapur, kebocoran stok bahan baku, dan kurangnya visibilitas HPP serta hak akses antar peran.",
    },
    architecture: {
      codePattern:
        "SPA React dengan backend Laravel 13 sebagai REST API (MVC + Service layer). Dashboard per peran lewat DashboardService, perhitungan HPP lewat RecipeObserver, dan event untuk order baru dan stok menipis.",
      localStorage:
        "MySQL/SQLite dengan 37 migrasi, indeks pada kolom filter kritis, serta transaksi database (DB::transaction) agar penjualan, tiket dapur, dan pengurangan stok bersifat atomik.",
      networking:
        "Trait BelongsToTenant + TenantScope memisahkan data tiap kafe otomatis, rate limit per tenant, dan matriks hak akses Spatie per role (Owner, Admin, Kasir, Dapur).",
      optimization:
        "Queue untuk audit log dan notifikasi, cache Redis, kompresi Gzip, dan query agregasi langsung di level SQL (JOIN) alih-alih memuat model Eloquent.",
      labels: ["Arsitektur Kode", "Database & Data", "Multi-Tenant & Akses", "Optimasi"],
      flow: [
        { name: "React 19 SPA", sub: "Vite, React Router, Axios" },
        { name: "REST API + Sanctum Token", sub: "Autentikasi berbasis token" },
        { name: "Laravel Controllers (Api/*)", sub: "+ Spatie Permission" },
        { name: "Service / Observer / Event / Queue Job", sub: "Logika bisnis & proses latar" },
        { name: "Eloquent + TenantScope", sub: "Global scope per tenant" },
      ],
      dataSources: [
        { name: "MySQL / SQLite", sub: "Database relasional" },
        { name: "Redis", sub: "Cache" },
      ],
    },
    biggestChallenge: {
      problem:
        "Halaman dashboard dan laporan lambat. Pada load test k6 (20 pengguna bersamaan), P95 response time mencapai 14,78 detik dengan throughput hanya 1,23 req/s.",
      cause:
        "Perhitungan HPP memuat ribuan TransactionItem ke memori PHP beserta relasinya, bahkan terhitung dua kali. Kolom filter tidak terindeks dan driver cache masih berbasis file.",
      solution:
        "Perhitungan HPP diganti JOIN + SUM langsung di SQL, hasil analisis margin di-cache 5 menit, indeks ditambahkan, cache dipindah ke Redis, dan audit log serta notifikasi dipindah ke queue. Hasilnya diukur ulang dengan k6.",
      result:
        "P95 turun dari 14,78 s menjadi 8,15 s (~45% lebih cepat) dan throughput naik ~1,9×.",
    },
    results: {
      performance: {
        label: "P95 Response Time",
        before: "14,78 s",
        after: "8,15 s",
        note: "~45% lebih cepat, throughput naik ~1,9×. Optimasi lanjutan tetap berjalan (target <500 ms).",
        ratioPercent: 55,
      },
      stability:
        "Sekitar 20 suite Feature test untuk API dan E2E Playwright per peran (admin, kasir, dapur, owner), ditambah dokumentasi PRD, ERD, dan flowchart.",
      stabilityTag: "Teruji E2E",
      appSize: "",
      learnings:
        "Menggunakan AI secara terarah untuk mempercepat implementasi fitur kompleks (POS, inventaris, dan HPP), lalu memverifikasi bottleneck serta keakuratan alurnya melalui profiling dan pengujian terstruktur.",
    },
  },
  {
    id: 6,
    title: "NexCash – Pelacak Keuangan Pribadi",
    des: "Aplikasi manajemen keuangan pribadi Android berbasis Jetpack Compose dan Material 3 untuk mencatat transaksi, anggaran berulang, multi-akun aset, kategori bertingkat, dan statistik keuangan. Seluruh data tersimpan lokal (offline-first).",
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
          "Pengguna baru sadar pengeluaran melewati batas di akhir bulan, dan harus membuat ulang anggaran setiap periode.",
        solution:
          "Anggaran berulang (bulanan, mingguan, kustom) yang periode berikutnya dibuat otomatis saat aplikasi dibuka (lazy period generation), tanpa server. Peringatan muncul saat pemakaian melewati 80% dan 100% per anggaran, dengan pengeluaran subkategori ikut dihitung ke kategori induknya dan pengaturan ambang per anggaran.",
      },
      {
        icon: "shield",
        title: "Saldo Tersebar di Banyak Akun & Transaksi Rutin Terlupa",
        problem:
          "Uang tersebar di tunai, bank, dan e-wallet, sementara tagihan atau pemasukan rutin sering tidak tercatat.",
        solution:
          "Multi-akun aset dengan saldo terhitung otomatis, serta transaksi berulang yang dibuat otomatis oleh WorkManager dan memperbarui saldo akun dalam satu transaksi database. Ditambah pengingat harian jika seharian belum mencatat apa pun.",
      },
      // {
      //   icon: "chart",
      //   title: "Pencatatan Tertunda Saat Offline",
      //   problem:
      //     "Aplikasi yang bergantung pada internet membuat pencatatan tertunda saat bepergian.",
      //   solution:
      //     "Dibangun offline-first dengan Room. Semua fitur berjalan tanpa jaringan, dengan kategori dan subkategori bertingkat, serta donut chart dan grafik Vico untuk membandingkan alokasi vs realisasi.",
      // },
    ],
    platform: "mobile",
    platformLabel: "Android (Kotlin)",
    role: "Android Developer",
    year: "Jul 2026 – Nov 2026",
    overview:
      "NexCash adalah aplikasi manajemen keuangan pribadi offline-first untuk Android yang dibangun dengan Kotlin, Jetpack Compose, dan Material 3 menggunakan Clean Architecture + MVVM dengan struktur modul feature-first. Membantu pengguna mencatat transaksi, mengelola multi-akun aset, mengatur kategori bertingkat, memantau anggaran berulang, menjalankan transaksi berulang, serta melihat statistik keuangan lewat grafik Vico dan donut chart.",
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
      "workmanager",
    ],
    star: {
      goal: "Aplikasi Android untuk mencatat keuangan harian dan memantau anggaran bulanan, bahkan tanpa internet.",
      technicalProblem:
        "Saldo multi-akun, kategori bertingkat, dan anggaran berulang harus tetap akurat dan instan tanpa internet, termasuk di perangkat dengan RAM terbatas.",
    },
    architecture: {
      codePattern:
        "Clean Architecture + MVVM dengan pola State/Event/Effect, struktur package feature-first (account, budgets, category, dashboard, notification, statistics, transaction, settings), dan Hilt untuk DI.",
      localStorage:
        "Room v5 dengan 13 entity dan 4 migrasi manual, soft delete pada transaksi, serta DataStore untuk pengaturan. Alur data reaktif memakai Kotlin Flow.",
      networking:
        "Belum memakai API. Seluruh data lokal, jadi arsitekturnya siap ditambah sumber data jarak jauh di layer Data.",
      optimization:
        "Agregasi (SUM, GROUP BY) dilakukan di query SQL, filter bulan memakai rentang epoch agar memanfaatkan index, perhitungan dashboard dijalankan di Dispatchers.Default, snapshot terakhir dashboard dipakai agar frame pertama tidak kosong, dan tombol memakai throttle guard untuk mencegah klik ganda.",
      flow: [
        { name: "UI Layer", sub: "Jetpack Compose + Navigation Compose" },
        { name: "ViewModel", sub: "State / Event / Effect (StateFlow)" },
        { name: "Domain: UseCase", sub: "Logika bisnis terisolasi" },
        { name: "Repository", sub: "Interface di Domain, implementasi di Data" },
        { name: "WorkManager", sub: "Transaksi berulang & pengingat harian" },
      ],
      dataSources: [
        { name: "Room Database", sub: "SQLite, lokal" },
        { name: "DataStore", sub: "Pengaturan" },
      ],
    },
    biggestChallenge: {
      problem:
        "Aplikasi berjalan normal saat debug, tetapi langsung force close saat start pada build release (Closed Test) dengan error Cannot find class ... TypeCategory.",
      cause:
        "Navigation type-safe memuat kelas argumen route lewat refleksi berdasarkan nama lengkap. R8 mengacak nama enum dan kelas @Serializable, sementara aturan ProGuard lama tidak mencakup package model domain.",
      solution:
        "Menambahkan aturan -keep enum, -keepnames untuk kelas @Serializable, dan -keep pada package navigasi. Perbaikan diverifikasi dengan menjalankan varian release secara lokal (installRelease), lalu dicatat di CHANGELOG dan TROUBLESHOOTING.md agar tidak terulang.",
    },
    results: {
      stability:
        "400+ unit test (use case, ViewModel, mapper, state) memakai JUnit 5, coroutines test, dan fake repository.",
      stabilityTag: "400+ Unit Test",
      appSize:
        "Build rilis memakai R8 shrinking + shrinkResources, aset vektor Material 3, dan 9 lokalisasi bahasa.",
      sizeAfterLabel: "R8 + Vector",
      sizeRatioPercent: 38,
      learnings:
        "Menerapkan Clean Architecture feature-first di Jetpack Compose, serta men-debug masalah R8 yang hanya muncul di build release.",
        // , merancang anggaran berulang tanpa server (model series + instance, dicatat di ADR)
    },
  },
  {
    id: 4,
    title: "Tasky Note – Aplikasi Todo List Flutter",
    des: "Aplikasi to-do list Flutter dengan dashboard ringkasan tugas, form tugas lengkap (tanggal, jam mulai/selesai, warna, kategori), dan halaman detail. Dibuat sebagai submission akhir kelas Flutter pemula dan portofolio awal Mobile Developer.",
    img: "/projects/tasky-note-app/iMockup - iPhone 15 Pro Max (14).webp",
    iconLists: [
      "/skills/mobile/Dart.svg",
      "/skills/mobile/Flutter.svg",
    ],
    link: "https://github.com/taufiqurrohman132/tasky-note-flutter",
    sourceCode: "https://github.com/taufiqurrohman132/tasky-note-flutter",
    platform: "mobile",
    platformLabel: "Android / iOS / Web (Flutter, Dart)",
    problemSolving: [
      {
        icon: "chart",
        title: "Tugas Tercecer Tanpa Gambaran Jelas",
        problem:
          "Catatan tugas harian yang tercampur antara yang sudah dan belum selesai membuat pengguna sulit melihat beban kerja hari ini.",
        solution:
          "Dashboard ringkasan 4 kartu (Today, Active, End Task, All Task) yang dihitung langsung dari daftar tugas, dengan daftar tugas aktif dan selesai dipisah.",
      },
      {
        icon: "clock",
        title: "Mengelola Tugas Terlalu Banyak Langkah",
        problem:
          "Menandai selesai atau menghapus tugas lewat banyak ketukan terasa lambat.",
        solution:
          "Gestur swipe pada kartu untuk menandai selesai, dan swipe pada daftar selesai untuk menghapus. Tiap tugas punya warna dan kategori (task, event, reminder, project) agar mudah dibedakan sekilas.",
      },
    ],
    role: "Mobile Developer",
    year: "Des 2025 – Jan 2026",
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
    tags: ["flutter", "dart", "material-design", "responsive-ui", "todo-app"],
    star: {
      goal: "Menyediakan aplikasi pengelola daftar tugas harian yang ringan, cepat dibuka, dan mudah dipakai untuk mencatat aktivitas.",
      technicalProblem:
        "Menjaga state daftar tugas tetap sinkron saat pengguna menambah, mencentang selesai, atau menghapus item tanpa rebuild seluruh widget tree.",
    },
    architecture: {
      codePattern:
        "Struktur sederhana berbasis folder models / pages / widget, dengan widget dipecah per bagian (header, overview, list, form) supaya mudah dibaca.",
      localStorage:
        "setState dengan getter turunan (_todoNotes, _doneNotes, todayCount), dan data tugas dikirim antar halaman lewat Navigator.pop(context, Note). Data saat ini tersimpan di memori.",
      networking:
        "ConstrainedBox dengan lebar maksimum, grid ringkasan 2 kolom di HP dan 4 kolom di layar lebar, serta SingleChildScrollView agar aman di layar kecil.",
      optimization:
        "Material 3/Material widget bawaan (DatePicker, TimePicker, ChoiceChip, Dismissible), format tanggal memakai intl, dan ListView.builder dengan shrinkWrap untuk daftar.",
      labels: ["Arsitektur Kode", "State & Data", "UI Responsif", "Komponen UI"],
      flow: [
        { name: "UI Layer (Pages / Widget)", sub: "HomePage · AddNotePage · NoteDetailPage · NoteItem" },
        { name: "State Lokal", sub: "StatefulWidget + setState" },
        { name: "Model", sub: "Note data class" },
        { name: "List<Note> di Memori", sub: "Penyimpanan sementara" },
      ],
      dataSources: [
        { name: "Navigator push/pop", sub: "Hasil dikirim balik via Navigator.pop" },
        { name: "Memori (RAM)", sub: "Belum ada penyimpanan permanen" },
      ],
    },
    biggestChallenge: {
      problem:
        "Tampilan harus tetap rapi di berbagai ukuran layar (HP, tablet, web). Overview card dan form mudah overflow atau terlalu melebar di layar lebar.",
      cause:
        "Layout awal memakai tinggi dan lebar yang kaku, dan daftar di dalam SingleChildScrollView memicu konflik scroll antar-widget.",
      solution:
        "Menerapkan GridView dengan jumlah kolom adaptif berdasarkan lebar layar dan tinggi kartu tetap, membatasi lebar konten dengan ConstrainedBox, serta memakai shrinkWrap + NeverScrollableScrollPhysics pada daftar bersarang.",
    },
    results: {
      stabilityLabel: "Hasil",
      stabilityTag: "3 Halaman Utama",
      stability:
        "Aplikasi berjalan dengan tiga halaman utama (Home, Add Task, Detail), validasi judul, dan interaksi swipe. Platform Android, iOS, dan Web sudah disiapkan oleh Flutter.",
      scope: {
        label: "Cakupan",
        tag: "Fondasi UI & Navigasi",
        note: "Proyek ini berfokus pada fondasi UI dan navigasi. Penyimpanan permanen dan state management belum diterapkan, dan itu jadi langkah pengembangan berikutnya.",
      },
      appSize: "",
      learnings:
        "Dasar Flutter (widget tree, StatefulWidget, Navigator, layout responsif), memecah UI jadi widget kecil, dan menyadari kebutuhan penyimpanan lokal serta state management untuk skala lebih besar.",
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
