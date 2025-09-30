import React, {
    FormEvent, JSX, useEffect, useState
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CancelIcon from '@mui/icons-material/Cancel';
import SaveIcon from '@mui/icons-material/Save';
import Button from '@mui/material/Button';
import { RootState } from '../../store';
import { Film } from './types/Film';

export default function FilmEdit(): JSX.Element {
    const { films, editingFilm } = useSelector((state: RootState) => state.films);

    const currentFilm: Film | undefined = films.find((film) => film.id === editingFilm);

    const [title, setTitle] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [rating, setRating] = useState<number | string>('');
    const [picture, setPicture] = useState<string>('');
    const dispatch = useDispatch();

    function clearForm(): void {
        setTitle('');
        setDescription('');
        setRating('');
        setPicture('');
    }

    useEffect(() => {
        if (currentFilm) {
            setTitle(currentFilm.title);
            setDescription(currentFilm.description);
            setRating(currentFilm.rating);
            setPicture(currentFilm.picture);
        }
    }, [currentFilm]);

    function handleEditingFilm(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        dispatch({
            type: 'films/editing',
            payload: {
                id: editingFilm,
                changes: {
                    title, description, rating, picture, isWatching: false
                }
            }
        });
        clearForm();
    }

    function handleCancelEditing(): void {
        dispatch({ type: 'films/cancelEditing' });
        clearForm();
    }

    return (
        <div>
            {currentFilm &&
                (
                    <>
                        <h1> Edition Film </h1>
                        <form onSubmit={handleEditingFilm}>
                            <input
                              type="text"
                              placeholder="title"
                              value={title}
                              onChange={(e) => { setTitle(e.currentTarget.value); }}
                            />
                            <input
                              type="text"
                              placeholder="description"
                              value={description}
                              onChange={(e) => { setDescription(e.currentTarget.value); }}
                            />
                            <input
                              type="number"
                              placeholder="rating"
                              value={rating}
                              onChange={(e) => { setRating(Number(e.currentTarget.value)); }}
                              step="0.1"
                              min="0"
                              max="10"
                            />
                            <input
                              type="url"
                              value={picture}
                              placeholder="url"
                              onChange={(e) => { setPicture(e.currentTarget.value); }}
                            />
                            <Button type="submit" startIcon={<SaveIcon />}> save </Button>
                            <Button
                              type="button"
                              onClick={() => { handleCancelEditing(); }}
                              startIcon={
                                    <CancelIcon style={{ color: 'red' }} />
                                }
                            > Cancel
                            </Button>
                        </form>
                    </>
                )}
        </div>
    );
}
