export default defineAppConfig({
  global: {
    meetingLink: '',
    available: false,
  },
  profile: {
    name: 'Rizqy Resha Prameswara',
    job: 'Software Engineer',
    email: 'rizqyresha22@gmail.com',
    phone: 'South Tangerang, Indonesia',
    picture: '/profile/rizqy-profile.jpeg',
  },
  socials: {
    github: '',
    twitter: '',
    linkedin: '',
    instagram: '',
    spotify: '',
  },
  seo: {
    title: 'Rizqy Resha Prameswara | Software Engineer',
    description: 'Portfolio of Rizqy Resha Prameswara, a software engineer focused on scalable web applications, system integration, and digital transformation.',
    url: 'http://localhost:3000',
  },
  ui: {
    colors: {
      primary: 'emerald',
      neutral: 'neutral',
    },
    notifications: {
      position: 'top-0 bottom-auto',
    },
    notification: {
      progress: {
        base: 'absolute bottom-0 end-0 start-0 h-0',
        background: 'bg-transparent dark:bg-transparent',
      },
    },
    button: {
      slots: {
        base: 'cursor-pointer',
      },
      defaultVariants: {
        color: 'neutral',
      },
    },
    input: {
      defaultVariants: {
        color: 'neutral',
      },
    },
    textarea: {
      defaultVariants: {
        color: 'neutral',
      },
    },
    icons: {
      loading: 'lucide:loader',
    },
  },
  link: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: '/apple-touch-icon.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: '/favicon-32x32.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: '/favicon-16x16.png',
    },
    {
      rel: 'manifest',
      href: '/site.webmanifest',
    },
  ],
})
