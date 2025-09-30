import React, { JSX } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ClearIcon from '@mui/icons-material/Clear';
import styles from './Dishes.module.css';
import selectDishes from './selector';
import { DishId } from './types/Dish';
import DishEditForm from './DishEditForm';

export default function Dishes(): JSX.Element {
  const dishes = useSelector(selectDishes);
  const dispatch = useDispatch();

  const handleDelete = (id: DishId): void => {
    dispatch({ type: 'dishes/delete', payload: id });
  };

  return (
    <div>
      <h1>Dishes list</h1>
      <ul className={styles.list}>
        {dishes.map((dish) => (
          <li key={dish.id} className={styles.dishCard}>
            <DishEditForm dish={dish} />
            <h3 className={styles.heading}>{dish.title}</h3>
            <p className={styles.category}>{dish.category}</p>
            <img className={styles.image} src={dish.image} alt={dish.title} />
            <p className={styles.price}>{dish.price} €</p>
            <ClearIcon onClick={() => handleDelete(dish.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
