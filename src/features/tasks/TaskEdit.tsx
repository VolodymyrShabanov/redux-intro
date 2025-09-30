import React, {
    FormEvent, JSX, useEffect, useState
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';

export default function TaskEdit(): JSX.Element {
    const tasksState = useSelector((state: RootState) => state.tasks);
    const { tasks, taskEdit } = tasksState;
    const [title, setTitle] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const dispatch = useDispatch();

    const editingTask = tasks.find((t) => t.id === taskEdit);

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
        } else {
            setTitle('');
            setDescription('');
        }
    }, [editingTask]);

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault(); // останавливает переадресацию на другую страницу

        dispatch({
            type: 'tasks/edit',
            payload: {
                id: taskEdit,
                changes: { title, description, isDone: false }
            }
        });
    }

    function handleCancelEdit(): void {
        dispatch({ type: 'tasks/cancelEdit' });
        setTitle('');
        setDescription('');
    }

    return (
        <div>
            {taskEdit && (
            <>
            <h3> Task Edit </h3>
            <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="title"
                  value={title}
                  onChange={(e) => setTitle(e.currentTarget.value)}
                />
                <input
                  type="text"
                  placeholder="description"
                  value={description}
                  onChange={(e) => setDescription(e.currentTarget.value)}
                />
                <button type="submit">
                    Edit task
                </button>
                <button type="button" onClick={handleCancelEdit}>Cancel</button>
            </form>
            </>
          )}
        </div>
    );
}
