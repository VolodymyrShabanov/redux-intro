import React, { JSX } from 'react';
import FilmCreation from '../../features/films/FilmCreation';
import Films from '../../features/films/Films';

export default function FilmsPage(): JSX.Element {
  return (
    <div>
        <FilmCreation />
        <Films />
    </div>
  );
}
