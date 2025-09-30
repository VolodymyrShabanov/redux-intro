import React, { JSX } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '../Layout/Layout';

import Home from '../components/Home/Home';
import CounterPage from '../components/CounterPage/CounterPage';
import SandwichPage from '../components/Sandwich/SandwichPage';
import TasksPage from '../components/TasksPage/TasksPage';
import FilmsPage from '../components/FilmsPage/FilmsPage';
import MoviesPage from '../components/MoviesPage/MoviesPage';
import StudentsPage from '../components/StudentsPage/StudentsPage';
import DishesPage from '../components/DishesPage/DishesPage';

function App(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="counter-page" element={<CounterPage />} />
        <Route path="sandwich-page" element={<SandwichPage />} />
        <Route path="tasks-page" element={<TasksPage />} />
        <Route path="films-page" element={<FilmsPage />} />
        <Route path="movies-page" element={<MoviesPage />} />
        <Route path="students-page" element={<StudentsPage />} />
        <Route path="dishes-page" element={<DishesPage />} />
      </Route>
    </Routes>
  );
}

export default App;
