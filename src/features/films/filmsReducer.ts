import { uid } from 'uid';
import { Action } from './types/Action';
import FilmsState from './types/FilmsState';

const initialState: FilmsState = {
    films: [
    {
        id: uid(),
        title: 'Супермен',
        description: 'Супермену предстоит совместить своё инопланетное криптонское происхождение с человеческим воспитанием в роли репортёра Кларка Кента. Будучи воплощением истины, справедливости и человеческого образа жизни, он вскоре оказывается в мире, где всё это кажется старомодным.',
        rating: 7.2,
        picture: 'https://m.media-amazon.com/images/M/MV5BODU1NGZlMTItYjAzZi00MDIwLWE4ZWItMjVlZjZjMWQ4ZDZhXkEyXkFqcGc@._V1_QL75_UX180_CR0,3,180,266_.jpg',
        isWatching: false
    },
    {
        id: uid(),
        title: 'Орудия',
        description: 'When all but one child from the same class mysteriously vanish on the same night at exactly the same time, a community is left questioning who or what is behind their disappearance',
        rating: 7.6,
        picture: 'https://m.media-amazon.com/images/M/MV5BY2ZiN2ZlYjItZjVkYi00Y2I0LTlhY2MtZDE4YmU0NGQ5ZGM4XkEyXkFqcGc@._V1_QL75_UX180_CR0,0,180,266_.jpg',
        isWatching: false
    },
    {
        id: uid(),
        title: 'Долгая прогулка',
        description: 'A group of teenage boys compete in an annual contest known as "The Long Walk," in which they must maintain a certain walking speed or get shot.',
        rating: 7.4,
        picture: 'https://m.media-amazon.com/images/M/MV5BZjZkNTU3ODUtZjU3OC00ZDIzLWFjNDItNTk0NWY4YWYyN2MzXkEyXkFqcGc@._V1_QL75_UY266_CR4,0,180,266_.jpg',
        isWatching: false
    }
],
editingFilm: null,
};

export default function filmsReducer(
    state: FilmsState = initialState,
    action: Action
): FilmsState {
    switch (action.type) {
        case 'films/addFilm':
            return {
                ...state,
                films: [...state.films, { id: uid(), ...action.payload }]
            };
        case 'films/changeStatus':
            return {
                ...state,
                films: state.films.map(
                    (film) =>
                        film.id === action.payload ?
                            { ...film, isWatching: !film.isWatching } : film)
            };
        case 'films/startEditing':
            return {
                ...state,
                editingFilm: action.payload
            };
        case 'films/editing':
            return {
                ...state,
                films: [...state.films.map(
                    (film) =>
                        film.id === action.payload.id ?
                            { ...film, ...action.payload.changes } : film
                )],
                editingFilm: null
            };
        case 'films/cancelEditing':
            return {
                ...state,
                editingFilm: null
            };
        case 'films/remove':
            return {
                ...state,
                films: [...state.films.filter((film) => film.id !== action.payload)]
            };
        default:
            return state;
    }
}
