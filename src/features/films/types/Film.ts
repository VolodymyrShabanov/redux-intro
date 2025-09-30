export interface Film {
    id: string,
    title: string,
    description: string,
    rating: number,
    picture: string
    isWatching: boolean;
}

export type FilmCredentials = Omit<Film, 'id'>;

export type FilmPartial = Partial<Omit<Film, 'id'>>;
