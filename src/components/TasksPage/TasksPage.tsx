import React, { JSX } from 'react';
import TaskCreation from '../../features/tasks/TaskCreation';
import Tasks from '../../features/tasks/Tasks';

export default function TasksPage(): JSX.Element {
  return (
    <div>
        <h1>TasksPage</h1>
        <TaskCreation />
        <Tasks />
    </div>
  );
}
