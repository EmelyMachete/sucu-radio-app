export interface Advertisement {
  id: string;
  title: string;
  src: string;
}

export const advertisementPlaylist: Advertisement[] = [
  {
    id: 'sucu-radio',
    title: 'SUCU Radio SA',
    src: `${import.meta.env.BASE_URL}advertising/sucu-radio-advert.mp4`,
  },
  {
    id: 'sucu-media-group',
    title: 'SUCU Media Group',
    src: `${import.meta.env.BASE_URL}advertising/sucu-media-group-advert.mp4`,
  },
];
