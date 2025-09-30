import React, { JSX } from 'react';
import StudentCreate from '../../features/students/StudentCreate';
import Students from '../../features/students/Students';

export default function StudentsPage(): JSX.Element {
  return (
    <div>
        <StudentCreate />
        <Students />
    </div>
  );
}
