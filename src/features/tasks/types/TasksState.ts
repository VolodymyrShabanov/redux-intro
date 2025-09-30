import Task from './Task';

export default interface TasksState {
    tasks: Task[];
    taskEdit: string | null;
}

// не предпочтительный вариант т.к. тяжелее масштабировать
// type TasksState = Task[];
// export default TasksState;
