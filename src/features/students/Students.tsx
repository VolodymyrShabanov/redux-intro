import React, { JSX } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Student from './types/Student';
import StudentEdit from './StudentEdit';

export default function Students(): JSX.Element {
    const students: Student[] = useSelector((state: RootState) => state.students);

    return (
        <div>
            <h1>Students list</h1>
            {students.map((student) => (
                <div key={student.id}>
                    <StudentEdit student={student} />
                </div>
            ))}
        </div>
    );
}
