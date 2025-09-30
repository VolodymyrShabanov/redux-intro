import React, { FormEvent, JSX, useState } from 'react';
import { useDispatch } from 'react-redux';

export default function TaskCreation(): JSX.Element {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const dispatch = useDispatch();

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault(); // останавливает переадресацию на другую страницу

    // TODO:  доработать если форма пустая - не заполнено поле/я
    dispatch({
      type: 'tasks/add',
      payload: { title, description, isDone: false }
    });
    setTitle('');
    setDescription('');
  }

  return (
    <div>
      <h1>Task creation form</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="title"
          value={title}
          onChange={(e) => setTitle(e.currentTarget.value)}
          required
        />
        <input
          type="text"
          placeholder="description"
          value={description}
          onChange={(e) => setDescription(e.currentTarget.value)}
          required
        />
        <button type="submit">
          create task
        </button>
      </form>
    </div>
  );
}
