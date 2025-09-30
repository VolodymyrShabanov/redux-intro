import React, { JSX } from 'react';
import DishForm from '../../features/dishes/DishForm';
import Dishes from '../../features/dishes/Dishes';

export default function DishesPage(): JSX.Element {
  return (
    <div>
        <DishForm />
        <Dishes />
    </div>
  );
}
