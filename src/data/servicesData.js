import { FileText, Keyboard, PenLine, Presentation } from "lucide-react";

export const services = [
  {
    id: "formatting",
    icon: FileText,
    title: "Formatting",
    description: "Rapikan dokumen kamu jadi lebih profesional dan sesuai standar.",
    categories: [
      {
        name: "Microsoft Word",
        items: [
          "Penggunaan EYD",
          "Format Standar",
          "Daftar Isi / Tabel / Gambar",
          "Page Number",
          "Daftar Pustaka",
        ],
      },
      {
        name: "Microsoft Excel",
        items: ["Penggunaan EYD", "Format Standar"],
      },
    ],
  },
  {
    id: "typing",
    icon: Keyboard,
    title: "Typing",
    description: "Layanan pengetikan cepat dan akurat dari berbagai sumber.",
    categories: [
      {
        name: "Microsoft Word",
        items: [
          "Video to Text",
          "Audio to Text",
          "Reguler Typing (from text)",
          "Tabel / Chart",
        ],
      },
      {
        name: "Microsoft Excel",
        items: [
          "Reguler Typing (from text)",
          "Data Cleaning",
          "Chart / Tabel",
          "Formula (by request)",
          "Others (depend on customer needs)",
        ],
      },
      {
        name: "Microsoft PowerPoint",
        items: ["Content from Customer", "Content Included"],
      },
    ],
  },
  {
    id: "writing",
    icon: PenLine,
    title: "Writing",
    description: "Jasa tulis tangan dari berbagai sumber di media yang kamu pilih.",
    categories: [
      {
        name: "Services",
        items: ["Video Source", "Audio Source", "Reguler Writing (from text)"],
      },
      {
        name: "Media Available",
        items: ["A4", "A5", "B5", "F4", "Folio"],
      },
    ],
  },
];

export const packages = [
  {
    name: "Crusher",
    range: "< 150 halaman",
    features: [
      "Daftar Isi, Tabel, Gambar",
      "No. Halaman",
      "Format",
      "Revisi maks 1 kali",
    ],
    highlight: false,
  },
  {
    name: "Separator",
    range: "150 – 250 halaman",
    features: [
      "Daftar Isi, Tabel, Gambar",
      "No. Halaman",
      "Format",
      "Revisi maks 3 kali",
    ],
    highlight: true,
  },
  {
    name: "Reaktor",
    range: "250 – 350 halaman",
    features: [
      "Daftar Isi, Tabel, Gambar",
      "No. Halaman",
      "Format",
      "Revisi maks 5 kali",
    ],
    highlight: false,
  },
];

export const notes = [
  "Wajib DP 50% untuk menghindari hit & run.",
  "Harga dapat berubah menyesuaikan deadline dan tingkat kesulitannya.",
];

export const contact = {
  instagram: "@flowformatting",
  whatsapp: "0812-9514-6820",
  tagline: "Solusi tepat kalo tugas numpuk — kami selalu ada 24/7 untukmu!",
};