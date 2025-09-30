import React, { FormEvent, JSX, useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import { useDispatch } from 'react-redux';

interface Props {
    id: string;
}
export default function MovieEdit(props: Props): JSX.Element {
    const { id } = props;
    const [title, setTitle] = useState<string>('');
    const [toggle, setToggle] = useState<boolean>(false);
    const dispatch = useDispatch();

    const [error, setError] = useState<string>('');

    function validateInputs(): boolean {
        if (title.trim() === '') {
            setError('Title is required field');
            return false;
        }
        return true;
    }

    function visibilityAndClearForm(): void {
        setToggle(!toggle);
        setTitle('');
        setError('');
    }

    function handleEdit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();

        if (validateInputs()) {
            dispatch({ type: 'movies/editTitle', payload: { id, newTitle: title } });
         visibilityAndClearForm();
        }
    }

    return (
        <div>
            <EditIcon onClick={() => visibilityAndClearForm()} />
            {toggle &&
                (
                    <form onSubmit={handleEdit}>
                        {error && (<div style={{ color: 'red' }}>{error}</div>)}
                        <input
                          type="text"
                          placeholder="text"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                        />
                        <button type="submit">Save</button>
                    </form>
                )}
        </div>
    );
}
