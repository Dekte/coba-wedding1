
/**
 * PUSAT PENGATURAN & CUSTOMISASI WEBSITE
 * Ubah semua data, link, gambar, dan teks di sini.
 */

// 1. PENGATURAN UMUM
export const CONFIG = {
  websiteTitle: "The Cosmic Union", // Judul di Tab Browser (perlu ubah di index.html juga jika statis)
  defaultGuestName: "Distinguished Guest", // Nama tamu default jika tidak ada di URL
  autoPlayMusic: true, // Apakah musik otomatis menyala setelah masuk
};

// 2. ASET GAMBAR & AUDIO
export const ASSETS = {
  // Musik Latar (URL mp3)
  music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', 
  
  // Gambar Latar Belakang & Dekorasi
  heroBackground: 'https://picsum.photos/1080/1920?random=3', // Background halaman utama (Vertical direkomendasikan untuk mobile)
  
  // Foto Mempelai
  groom: 'https://picsum.photos/400/500?random=1',
  bride: 'https://picsum.photos/400/500?random=2',

  // Galeri Foto (Masukkan URL foto-foto prewedding di sini)
  gallery: [
    'https://picsum.photos/600/600?random=10', // Foto 1 (Kotak)
    'https://picsum.photos/600/800?random=11', // Foto 2 (Portrait)
    'https://picsum.photos/800/600?random=12', // Foto 3 (Landscape)
    'https://picsum.photos/600/800?random=13', // Foto 4 (Portrait)
    'https://picsum.photos/800/800?random=14', // Foto 5 (Kotak)
    'https://picsum.photos/800/600?random=15', // Foto 6 (Landscape)
  ]
};

// 3. DATA MEMPELAI & ACARA
export const COUPLE_DATA = {
  // Data Pria
  groomName: "Rizky", // Nama Panggilan
  groomFull: "Rizky Aditya", // Nama Lengkap
  groomParents: "Son of Mr. X & Mrs. Y", // Nama Orang Tua
  groomInstagram: "https://instagram.com", // Link Instagram
  groomRole: "Groom",
  groomStats: { label: "Charisma", color: "bg-indigo-900" }, // Stats untuk tampilan game

  // Data Wanita
  brideName: "Putri", // Nama Panggilan
  brideFull: "Putri Anggraeni", // Nama Lengkap
  brideParents: "Daughter of Mr. A & Mrs. B", // Nama Orang Tua
  brideInstagram: "https://instagram.com", // Link Instagram
  brideRole: "Bride",
  brideStats: { label: "Intelligence", color: "bg-cyan-500" }, // Stats untuk tampilan game

  // Data Acara
  date: "2024-12-24T09:00:00", // Format: YYYY-MM-DDTHH:mm:ss
  locationName: "Grand Galaxy Hall",
  locationAddress: "Jl. Bima Sakti No. 88, Kota Bintang",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0!2d106.8!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v1600000000000!5m2!1sen!2sid", // Embed Map URL dari Google Maps
  
  // Data Rekening (Hadiah)
  bankName: "BCA",
  bankNumber: "123-456-7890",
  bankHolder: "Rizky Aditya"
};

// 4. TEKS TAMPILAN (UI TEXT)
// Ubah kata-kata di website di sini
export const UI_TEXT = {
  welcome: {
    supertitle: "The Wedding Of",
    inviteLabel: "Special Invitation For:",
    button: "OPEN INVITATION",
    footer: "JOURNEY BEYOND THE HORIZON"
  },
  hero: {
    saveTheDate: "Save The Date",
    tagline: "DISCOVER YOURSELF",
  },
  countdown: {
    title: "Mission Countdown",
  },
  couple: {
    title: "The Pilots",
    subtitle: "Select Your Character",
    followButton: "Follow Mission",
    level: "LVL. 99"
  },
  location: {
    title: "Base Camp",
    requiredLabel: "REQUIRED",
    dateLabel: "Date:",
    timeLabel: "Time: 0900 Hours - Finish",
    button: "Open Navigation",
    gpsActive: "GPS: ACTIVE",
    scanning: "Scanning Area..."
  },
  gallery: {
    marquee: "VISUAL ARCHIVES • CAPTURED MEMORIES • COSMIC LOVE • ",
    title: "Visual",
    titleHighlight: "Logs",
    systemStatus: "[System Status: Online]\n[Loading Images...]",
    imgPrefix: "IMG_00"
  },
  gift: {
    title: "Supply Drop",
    description: "Your presence is our greatest fuel. However, if you wish to equip us for our journey:",
    copyButton: "COPY COORDINATES",
    copyButtonSuccess: "COORDINATES COPIED!"
  }
};
