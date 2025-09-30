import React, { JSX } from 'react';
import MovieCreation from '../../features/movies/MovieCreation';
import Movies from '../../features/movies/Movies';

export default function MoviesPage(): JSX.Element {
  return (
    <div>
        <MovieCreation />
        <Movies />
    </div>
  );
}
