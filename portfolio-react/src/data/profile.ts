export type Profile = {
  name: string
  title: string
  location: string
  bio: string
  stats: {
    yearsExperience: number
    projects: number
    clients: number
  }
}

const profile: Profile = {
  name: 'Aditya Nur',
  title: 'Frontend Developer',
  location: 'Indonesia',
  bio: 'Menciptakan pengalaman web yang intuitif dan berkinerja tinggi. Dengan keahlian di React dan TypeScript, saya fokus membangun antarmuka pengguna yang responsif, efisien, dan mudah diakses, memastikan pengalaman terbaik bagi pengguna dan developer.',
  stats: {
    yearsExperience: 3,
    projects: 12,
    clients: 6,
  },
}

export default profile
