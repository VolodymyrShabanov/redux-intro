import React, { JSX } from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar/NavBar';
import styles from './Layout.module.css';

export default function Layout(): JSX.Element {
  return (
    <>
        <header className={styles.header}>
            <NavBar />
        </header>
            <Outlet />
        <footer>
            Footer
        </footer>
    </>
  );
}
