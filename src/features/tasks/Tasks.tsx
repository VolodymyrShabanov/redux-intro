import React, { JSX, } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import EditIcon from '@mui/icons-material/Edit';
import { RootState } from '../../store';
import TaskEdit from './TaskEdit';

export default function Tasks(): JSX.Element {
  const tasksState = useSelector((state: RootState) => state.tasks);
  const dispatch = useDispatch();

  function handleChangeStatus(id: string): void {
    dispatch({ type: 'tasks/changeStatus', payload: id });
  }

  function handleRemove(id: string): void {
    dispatch({ type: 'tasks/remove', payload: id });
  }

  function handleStartEdit(id: string): void {
    dispatch({ type: 'tasks/startEdit', payload: id });
  }

  return (
    <div>
      <h1>Tasks</h1>
      <ul>
        {tasksState.tasks.map((task) => (
          <li key={task.id}>

            <div style={
              task.isDone ? { textDecoration: 'line-through' } : { textDecoration: 'none' }
            }
            >
              <b>Title: {task.title} </b>
              <br />
              Description: {task.description}
            </div>
            {/* <button type="button" onClick={() => handleChangeStatus(task.id)}>
              Change status
            </button> */}

            <TaskEdit />
            {
              task.isDone ?
                <CheckBoxIcon style={{ color: 'green' }} onClick={() => handleChangeStatus(task.id)} />
                :
                <CheckBoxOutlineBlankIcon onClick={() => handleChangeStatus(task.id)} />
            }

            {/* <button type="button" onClick={() => handleRemove(task.id)}>
              Remove
            </button> */}
            <EditIcon style={{ color: 'blue' }} onClick={() => handleStartEdit(task.id)} />
            <DeleteIcon style={{ color: 'red' }} onClick={() => handleRemove(task.id)} />
          </li>

        ))}
      </ul>
    </div>
  );
}
