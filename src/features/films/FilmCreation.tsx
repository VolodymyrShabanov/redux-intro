import React, { FormEvent, JSX, useState } from 'react';
import { useDispatch } from 'react-redux';

export default function FilmCreation(): JSX.Element {
    const [title, setTitle] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [rating, setRating] = useState<number | string>('');
    const [picture, setPicture] = useState<string>('');
    const dispatch = useDispatch();

    function handleAddFilm(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        dispatch({
            type: 'films/addFilm',
            payload: {
                title, description, rating, picture, isWatching: false
            }
        });
        setTitle('');
        setDescription('');
        setRating('');
        setPicture('');
    }

    return (
        <div>
            <h1> Film Creation </h1>
            <form onSubmit={handleAddFilm}>
                <input
                  type="text"
                  placeholder="title"
                  value={title}
                  onChange={(e) => { setTitle(e.currentTarget.value); }}
                  required
                />
                <input
                  type="text"
                  placeholder="description"
                  value={description}
                  onChange={(e) => { setDescription(e.currentTarget.value); }}
                  required
                />
                <input
                  type="number"
                  placeholder="rating"
                  value={rating}
                  onChange={(e) => { setRating(Number(e.currentTarget.value)); }}
                  step="0.1"
                  min="0"
                  max="10"
                  required
                />
                <input
                  type="url"
                  value={picture}
                  placeholder="url"
                  onChange={(e) => { setPicture(e.currentTarget.value); }}
                  required
                />
                <button type="submit">Add film</button>
            </form>
        </div>
    );
}
