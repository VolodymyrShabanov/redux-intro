import Action from './types/Action';
import SandwichState from './types/SandwichState';

const initialState: SandwichState = {
    value: 'Бутерброд:'
};

export default function sandwichReducer(
    state: SandwichState = initialState,
    action: Action
): SandwichState {
    switch (action.type) {
        case 'sandwich/add':
            return { ...state, value: `${state.value} ${action.payload}` };
        case 'sandwich/clear':
            // если нужно изменить какое-то поле/я
            return { ...state, value: 'Бутерброд: ' }; // или можем указать initialState для обнуления всего состояния;
        default:
            return state;
    }
}
