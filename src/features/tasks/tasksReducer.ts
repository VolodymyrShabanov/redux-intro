import { uid } from 'uid';
import Action from './types/Action';
import TasksState from './types/TasksState';

const initialState: TasksState = {
    tasks: [
        {
            id: uid(),
            title: 'JavaScript & React',
            description: 'Выучить JavaScript & React & Redux',
            isDone: false
        }
    ],
    taskEdit: null
};

export default function tasksReducer(
    state: TasksState = initialState,
    action: Action
): TasksState {
    switch (action.type) {
        case 'tasks/add':
            return { ...state, tasks: [...state.tasks, { id: uid(), ...action.payload }] };
        case 'tasks/changeStatus':
            return {
                ...state,
                tasks: state.tasks.map(
                    (task) => task.id === action.payload ? { ...task, isDone: !task.isDone } : task
                )
            };

        // НЕПРАВИЛЬНО
        // Мутация состояния: Строка el.isDone = !el.isDone напрямую изменяет (мутирует)
        // исходный объект el внутри массива state.tasks. Это нарушает основной принцип Redux.

        // tasks: state.tasks.map(
        //     (el) => {
        //         if (el.id === action.payload) {
        //             el.isDone = !el.isDone; // <-- Это мутация!
        //         }
        //         return el;
        //     }
        // )

        case 'tasks/remove':
            return {
                ...state,
                tasks: state.tasks.filter(
                    (task) => task.id !== action.payload
                )
            };

        case 'tasks/startEdit':
            return {
                ...state, taskEdit: action.payload
            };

        case 'tasks/edit':
            return {
                ...state,
                tasks: state.tasks.map(
                    (task) => task.id === action.payload.id
                        ?
                        {
                            // Спред-оператор (...) корректно перезаписывает существующие поля,
                            // не заботясь о том, являются ли они ложноподобными ("" или false).

                            ...task, ...action.payload.changes

                            // 📌 Почему лучше ??
                            // || = проверяет «truthy / falsy»
                            // (пустая строка, 0, false → заменяются).
                            // ?? = проверяет только null и undefined (
                            // оставляет false, 0, пустую строку).

                            // title: action.payload.changes.title ?? task.title,
                            // description: action.payload.changes.description ?? task.description,
                            // isDone: action.payload.changes.isDone ?? task.isDone
                        } : task
                ),
                taskEdit: null
            };
        case 'tasks/cancelEdit':
            return { ...state, taskEdit: null };
        default:
            return state;
    }
}
