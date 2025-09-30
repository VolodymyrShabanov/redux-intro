import React, { FormEvent, JSX, useState } from 'react';
import { useDispatch } from 'react-redux';
import { uid } from 'uid';

export default function StudentCreate(): JSX.Element {
    const [name, setName] = useState<string>('');
    const [lastName, setLastName] = useState<string>('');
    const [age, setAge] = useState<number>(0);
    const [department, setDepartment] = useState<string>('');

    const [error, setError] = useState<string>('');

    const dispatch = useDispatch();

    function validateInputs(): boolean {
        if (!name.trim()) {
            setError('Name is required field');
            return false;
        }
        if (!lastName.trim()) {
            setError('Last name is required field');
            return false;
        }
        if (!age) {
            setError('Age is required field');
            return false;
        }
        if (!department.trim()) {
            setError('Department is required field');
            return false;
        }
        return true;
    }

    function clearInputs(): void {
        setName('');
        setLastName('');
        setAge(0);
        setDepartment('');
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        if (validateInputs()) {
            dispatch({
                type: 'students/add',
                payload:
                {
                    id: uid(),
                    name: name.trim(),
                    lastName: lastName.trim(),
                    age,
                    department,
                    isRegistered: false
                }
            });
            setError('');
            clearInputs();
        }
    }

    return (
        <div>
            <h1>StudentCreate</h1>
            {error && <div style={{ color: 'red' }}>{error}</div>}
            <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="age"
                  min="0"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                />
                <select
                  name="select"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                >
                    <option value="" disabled>department</option>
                    <option value="automotive">automotive</option>
                    <option value="construction">construction</option>
                    <option value="economic">economic</option>
                    <option value="legal">legal</option>
                </select>
                <button type="submit">Save</button>
            </form>
        </div>
    );
}
