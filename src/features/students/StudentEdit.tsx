import React, {
    FormEvent,
    JSX,
    useEffect,
    useState
} from 'react';
import { useDispatch } from 'react-redux';
import { Button } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import DeleteIcon from '@mui/icons-material/Delete';
import Student from './types/Student';

interface Props {
    student: Student;
}

export default function StudentEdit(props: Props): JSX.Element {
    const { student } = props;

    const [id, setId] = useState<string>('');
    const [name, setName] = useState<string>('');
    const [lastName, setLastName] = useState<string>('');
    const [age, setAge] = useState<number>(0);
    const [department, setDepartment] = useState<string>('');
    const [isRegistered, setIsRegistered] = useState<boolean>(false);

    const [toggle, setToggle] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const dispatch = useDispatch();

    useEffect(() => {
        setId(student.id);
        setName(student.name);
        setLastName(student.lastName);
        setAge(student.age);
        setDepartment(student.department);
        setIsRegistered(student.isRegistered);
    }, [student, toggle]);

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

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        if (toggle && validateInputs()) {
            dispatch({
                type: 'students/edit',
                payload: {
                    id,
                    changes: {
                        name, lastName, age, department, isRegistered
                    }
                }
            });
            setToggle(!toggle);
            setError('');
        }
    }

    function handleDelete(): void {
        dispatch({ type: 'students/delete', payload: id });
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <fieldset
                  style={{
                        width: '500px',
                        backgroundColor: isRegistered ? 'lightgreen' : 'lightcoral'
                    }}
                  disabled={!toggle}
                >
                    <p>registered:
                        {
                            isRegistered
                                ?
                                (<span style={{ color: 'green' }}> credited</span>)
                                :
                                (<span style={{ color: 'red' }}> expelled</span>)
                        }
                    </p>
                    {
                        error && <div style={{ color: 'red' }}>{error}</div>
                    }
                    <label>Name: </label>
                    <input
                      type="text"
                      placeholder="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <br />
                    <label>Last name: </label>
                    <input
                      type="text"
                      placeholder="last name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                    <br />
                    <label>age: </label>
                    <input
                      type="number"
                      placeholder="age"
                      min="0"
                      max="100"
                      value={age}
                      onChange={(e) => setAge(Number(e.target.value))}
                    />
                    <br />
                    <label>department: </label>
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
                    <br />
                </fieldset>

                <Button
                  variant="outlined"
                  onClick={() => setToggle(!toggle)}
                  startIcon={(<EditSquareIcon />)}
                >
                    Edit
                </Button>

                <Button
                  type="submit"
                  variant="outlined"
                  style={{ color: 'green' }}
                  startIcon={(<SaveIcon />)}
                >
                    Save
                </Button>
                {toggle &&
                    (
                        <div>
                            <Button
                              variant="outlined"
                              style={{ color: 'orange' }}
                              onClick={() => toggle && setIsRegistered(!isRegistered)}
                              startIcon={(<HowToRegIcon />)}
                            >
                                credited / expelled
                            </Button>
                            <Button
                              variant="outlined"
                              style={{ color: 'red' }}
                              onClick={() => toggle && handleDelete()}
                              startIcon={(<DeleteIcon />)}
                            >
                                Delete
                            </Button>
                        </div>
                    )}
            </form>
        </div>
    );
}
