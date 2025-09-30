import React, { FormEvent, JSX, useState } from 'react';
import { useDispatch } from 'react-redux';

export default function MovieCreation(): JSX.Element {
    const [title, setTitle] = useState<string>('');
    const [genre, setGenre] = useState<string>('');

    const today = new Date().toISOString().substring(0, 10);

    const [releaseDate, setReleaseDate] = useState<string>(today);
    const [country, setCountry] = useState<string>('');

    const dispatch = useDispatch();

    const [error, setError] = useState<string>('');

    function validateInputs(): boolean {
        if (title.trim() === '') {
            setError('Title is required field');
            return false;
        }
        if (genre.trim() === '') {
            setError('Genre is required field');
            return false;
        }
        if (country.trim() === '') {
            setError('Country is required field');
            return false;
        }
        return true;

        // return (
        //     title.trim() === '' &&
        //     country.trim() === ''
        // );
    }

    function handleClearInputsAndError(): void {
        setTitle('');
        setGenre('');
        setCountry('');
        setReleaseDate(today);
        setError('');
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        if (validateInputs()) {
            dispatch({
                type: 'movies/add',
                payload: {
                    title,
                    genre,
                    country,
                    releaseDate
                }
            });
            handleClearInputsAndError();
        }
    }

    return (
        <div>
            <h1>Movie Creation</h1>
            <form onSubmit={handleSubmit}>
            {error && (<div style={{ color: 'red' }}>{error}</div>)}
                <input
                  type="text"
                  placeholder="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <select
                  name="genre"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                >
                    <option value="" disabled>genre</option>
                    <option value="action">action</option>
                    <option value="comedy">comedy</option>
                    <option value="horror">horror</option>
                    <option value="fantasy">fantasy</option>
                    <option value="documentary">documentary</option>
                </select>
                <input
                  type="text"
                  placeholder="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
                <input
                  type="date"
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                />
                <button type="submit">Add movie</button>
            </form>
        </div>
    );
}
