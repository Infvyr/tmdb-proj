export interface Show {
  id: number;
  name: string;
  genres: string[];
  status: string;
  premiered: string;
  ended: string;
  externals: {
    tvrage: number;
    thetvdb: number;
  };
  image: {
    medium: string;
    original: string;
  };
}
