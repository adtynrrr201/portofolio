export type Social = { id: string; label: string; url: string; icon: string }

const socials: Social[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/your-github', icon: 'bi-github' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/your-linkedin',
    icon: 'bi-linkedin',
  },
]

export default socials
