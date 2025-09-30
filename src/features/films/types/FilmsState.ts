import { Film } from './Film';

export default interface FilmsState {
    films: Film[];
    editingFilm: string | null;
}
