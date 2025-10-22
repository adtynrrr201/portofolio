export type Project = {
  id: string
  title: string
  description: string
  image: string
  demoUrl: string
  repoUrl: string
}

const projects: Project[] = [
  {
    id: 'p1',
    title: 'WeatherNow',
    description:
      'Aplikasi cuaca interaktif yang menampilkan kondisi terkini dan prakiraan. Mengintegrasikan OpenWeatherMap API, dilengkapi fitur pencarian lokasi, dan caching cerdas untuk performa optimal.',
    image: 'https://picsum.photos/seed/weather/600/400',
    demoUrl: 'https://example.com/weathernow',
    repoUrl: 'https://github.com/yourname/weathernow',
  },
  {
    id: 'p2',
    title: 'TaskFlow',
    description:
      'Papan tugas bergaya Kanban yang intuitif, dirancang untuk manajemen proyek yang efisien. Menawarkan fungsionalitas drag-and-drop yang mulus, filter canggih, dan tampilan yang dapat disesuaikan untuk alur kerja yang lebih baik.',
    image: 'https://picsum.photos/seed/tasks/600/400',
    demoUrl: 'https://example.com/taskflow',
    repoUrl: 'https://github.com/yourname/taskflow',
  },
  {
    id: 'p3',
    title: 'Movie Explorer',
    description:
      'Jelajahi dunia sinema dengan aplikasi pencarian film ini. Temukan film-film trending, lihat detail lengkap, dan simpan favorit Anda, didukung oleh The Movie Database (TMDB) API.',
    image: 'https://picsum.photos/seed/movies/600/400',
    demoUrl: 'https://example.com/movie-explorer',
    repoUrl: 'https://github.com/yourname/movie-explorer',
  },
]

export default projects
