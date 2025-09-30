import TaskCredentials from './TaskCredentials';
import TaskPartial from './TaskPartial';

type Action =
    | { type: 'tasks/add', payload: TaskCredentials }
    | { type: 'tasks/changeStatus', payload: string } // передаем id
    | { type: 'tasks/remove', payload: string } // передаем id
    | { type: 'tasks/startEdit', payload: string } // передаем id
    | { type: 'tasks/edit', payload: { id: string, changes: TaskPartial } }
    | { type: 'tasks/cancelEdit' };

export default Action;
