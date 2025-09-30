import { FilmCredentials, FilmPartial } from './Film';

export type Action =
    | { type: 'films/addFilm', payload: FilmCredentials }
    | { type: 'films/changeStatus', payload: string }
    | { type: 'films/startEditing', payload: string }
    | { type: 'films/editing', payload: { id: string, changes: FilmPartial } }
    | { type: 'films/cancelEditing' }
    | { type: 'films/remove', payload: string };
