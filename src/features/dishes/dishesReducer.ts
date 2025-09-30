import { uid } from 'uid';
import Dish from './types/Dish';
import Action from './types/Action';

const initialState: Dish[] = [
    {
        id: uid(),
        title: 'salad',
        category: 'snack',
        price: 9,
        image: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?q=80&w=3164&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
];

function dishesReducer(
    state: Dish[] = initialState,
    action: Action
): Dish[] {
    switch (action.type) {
        case 'dishes/create':
            return [...state, { id: uid(), ...action.payload }];
        case 'dishes/delete':
            return state.filter((dish) => dish.id !== action.payload);
        case 'dishes/edit':
            return state.map((dish) =>
                dish.id === action.payload.id
                ? action.payload
                : dish
            );
        default:
            return state;
    }
}

export default dishesReducer;
