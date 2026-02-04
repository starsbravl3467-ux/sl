
export interface Comment {
  id: string;
  user: string;
  text: string;
  date: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  repo: string;
  site: string;
  bot?: string;
  apkAvailable: boolean;
  apkStatus: 'available' | 'development';
  downloads: number;
  image: string;
  ratings: number[];
  comments: Comment[];
}

export const initialProjects: Project[] = [
  {
    id: 'happy-bird',
    name: 'Happy Bird',
    description: 'A fun arcade game where you navigate a bird through obstacles.',
    repo: 'https://github.com/starsbravl3467-ux/happybird/tree/main',
    site: 'https://happybird-trr1.vercel.app/',
    bot: '@happyck1ken_bot',
    apkAvailable: false,
    apkStatus: 'development',
    downloads: 0,
    image: 'https://images.unsplash.com/photo-1555848960-acaa53d67d26?auto=format&fit=crop&q=80&w=600',
    ratings: [5, 4],
    comments: [
      { id: '1', user: 'User1', text: 'Great game!', date: '2023-10-01' }
    ]
  },
  {
    id: 'froggy-jump',
    name: 'Froggy Jump',
    description: 'Help the frog jump to new heights in this exciting platformer.',
    repo: 'https://github.com/starsbravl3467-ux/Froggy-Jump',
    site: 'https://fluffy-fiesta-nine.vercel.app/',
    bot: '@froggyjump_bot',
    apkAvailable: false,
    apkStatus: 'development',
    downloads: 0,
    image: 'https://images.unsplash.com/photo-1570284613060-766c33850e00?auto=format&fit=crop&q=80&w=600',
    ratings: [],
    comments: []
  },
  {
    id: 'hyper-knife',
    name: 'Hyper Knife',
    description: 'Test your reflexes in this intense knife-throwing challenge.',
    repo: 'https://github.com/starsbravl3467-ux/HYPER',
    site: 'https://hyper-opal-six.vercel.app/',
    bot: '@hyperknife1_bot',
    apkAvailable: true,
    apkStatus: 'available',
    downloads: 120,
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da9e2f58?auto=format&fit=crop&q=80&w=600',
    ratings: [5, 5, 4],
    comments: []
  }
];
