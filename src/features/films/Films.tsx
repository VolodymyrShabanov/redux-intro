import React, { JSX } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import EditDocumentIcon from '@mui/icons-material/EditDocument';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { RootState } from '../../store';
import styles from './Films.module.css';
import FilmEdit from './FilmEdit';

export default function Films(): JSX.Element {
  const filmsState = useSelector((state: RootState) => state.films);
  const dispatch = useDispatch();

  function handleChangeStatus(id: string): void {
    dispatch({ type: 'films/changeStatus', payload: id });
  }

  const handleStartEditing = (id: string): void => {
    dispatch({ type: 'films/startEditing', payload: id });
  };

  function handleRemove(id: string): void {
    dispatch({ type: 'films/remove', payload: id });
  }

  return (
    <>
      <h1 className={styles.titleFilms}>Films</h1>
      <div className={styles.containerFilms}>
        {filmsState.films.map((film) => (
          <div key={film.id} className={styles.blockFilm}>
            <div className={styles.imageContainer}>
              <img src={film.picture} alt="film-picture" />
            </div>
            <div className={styles.title}>Title: {film.title}</div>
            <div className={styles.rating}>rating: {film.rating}</div>
            <div className={styles.description}>Description: {film.description}</div>
            <FilmEdit />
            <div className={styles.buttons}>
              {film.isWatching ?
                <CheckCircleIcon style={{ color: 'green' }} onClick={() => { handleChangeStatus(film.id); }} />
                :
                <CheckCircleOutlineIcon onClick={() => { handleChangeStatus(film.id); }} />}
              <EditDocumentIcon onClick={() => { handleStartEditing(film.id); }} />
              <DeleteOutlineIcon style={{ color: 'red' }} onClick={() => { handleRemove(film.id); }} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
