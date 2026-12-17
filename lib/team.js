// Team members shown on /team. Add a person = add one object here and put the photo in public/images/team/.
export const team = [
  {
    id: 'founder',
    name: { en: 'Mintesinot Mesfin', am: 'ምንተስኖት መስፍን' },
    roleKey: 'founder',
    photo: '/images/team/founder.webp',
    featured: true,
    socials: [
      { id: 'tiktok', icon: 'tiktok', url: 'https://www.tiktok.com/@mintedev' },
      { id: 'telegram', icon: 'telegram', url: 'https://t.me/mintedev' },
      { id: 'instagram', icon: 'instagram', url: 'https://www.instagram.com/mintedevv' },
    ],
  },
  {
    id: 'developer',
    name: { en: 'Developer', am: 'ዴቨሎፐር' },
    roleKey: 'developer',
    photo: '/images/team/developer.webp',
  },
  {
    id: 'video',
    name: { en: 'Video Editor', am: 'ቪዲዮ ኤዲተር' },
    roleKey: 'video',
    photo: '/images/team/video-editor.webp',
  },
];