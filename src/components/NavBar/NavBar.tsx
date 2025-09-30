import React, { JSX } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './NavBar.module.css';

export default function NavBar(): JSX.Element {
  return (
    <nav className={styles.container}>
        <NavLink className={styles.link} to="/">Home</NavLink>
        <NavLink className={styles.link} to="counter-page">Counter</NavLink>
        <NavLink className={styles.link} to="sandwich-page">Sandwich</NavLink>
        <NavLink className={styles.link} to="tasks-page">Tasks</NavLink>
        <NavLink className={styles.link} to="films-page">Films</NavLink>
        <NavLink className={styles.link} to="movies-page">Movies</NavLink>
        <NavLink className={styles.link} to="students-page">Students</NavLink>
        <NavLink className={styles.link} to="dishes-page">Dishes</NavLink>
    </nav>
  );
}
