import { uid } from 'uid';
import Student from './types/Student';
import Action from './types/Action';

const initialState: Student[] = [
    {
        id: uid(),
        name: 'Vlad',
        lastName: 'Tor',
        age: 19,
        department: 'automotive',
        isRegistered: false
    }
];

function studentReducer(
    state: Student[] = initialState,
    action: Action
): Student[] {
    switch (action.type) {
        case 'students/add':
            return [...state, { id: uid(), ...action.payload }];
        case 'students/delete':
            return state.filter((student) => student.id !== action.payload);
        case 'students/registered':
            return state.map((student) =>
                student.id === action.payload
                    ? {
                        ...student,
                        isRegistered: !student.isRegistered
                    }
                    : student
            );
        case 'students/edit':
            return state.map((student) =>
                student.id === action.payload.id
                    ? {
                        ...student,
                        ...action.payload.changes
                    }
                    : student
            );
        default:
            return state;
    }
}

export default studentReducer;
