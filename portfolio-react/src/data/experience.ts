export type Experience = {
  id: string
  role: string
  company: string
  period: string
  summary: string
}

const experience: Experience[] = [
  {
    id: 'e1',
    role: 'Frontend Developer',
    company: 'Freelance',
    period: '2022 - Sekarang',
    summary:
      'Mengembangkan solusi frontend kustom, termasuk landing page yang responsif, dashboard admin interaktif, dan Single Page Application (SPA) berkinerja tinggi untuk UMKM dan startup, meningkatkan engagement pengguna dan efisiensi operasional.',
  },
  {
    id: 'e2',
    role: 'Web Developer',
    company: 'Community Projects',
    period: '2021 - 2022',
    summary:
      'Berperan aktif sebagai kontributor dalam proyek-proyek komunitas, membangun dan memelihara website event serta portal informasi yang memfasilitasi komunikasi dan kolaborasi antar anggota.',
  },
]

export default experience
