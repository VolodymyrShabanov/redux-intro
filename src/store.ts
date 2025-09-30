import { combineReducers, createStore } from 'redux';
import counterReducer from './features/counter/counterReducer';
import sandwichReducer from './features/sandwich/sandwichReducer';
import tasksReducer from './features/tasks/tasksReducer';
import filmsReducer from './features/films/filmsReducer';
import moviesReducer from './features/movies/moviesReducer';
import studentReducer from './features/students/studentsReducer';
import dishesReducer from './features/dishes/dishesReducer';

const store = createStore(combineReducers(
    {
        counter: counterReducer,
        sandwich: sandwichReducer,
        tasks: tasksReducer,
        films: filmsReducer,
        movies: moviesReducer,
        students: studentReducer,
        dishes: dishesReducer,
    }
));

export default store;

export type RootState = ReturnType<typeof store.getState>;
