import React, { JSX } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';

export default function Sandwich(): JSX.Element {
    const dispatch = useDispatch();
    const sandwich = useSelector((state: RootState) => state.sandwich.value);

    const handleAddIngredient = (event: React.MouseEvent<HTMLButtonElement>): void => {
        const ingredient = event.currentTarget.dataset.ingredient || '';

        dispatch({ type: 'sandwich/add', payload: `${ingredient}` });
    };

    function handleClear(): void {
        dispatch({ type: 'sandwich/clear' });
    }

    return (
        <div>
            <h1>Sandwich</h1>
            <p>{sandwich}</p>
            <button type="button" data-ingredient="Хлеб" onClick={handleAddIngredient}>добавить хлеб</button>
            <button type="button" data-ingredient="Колбаса" onClick={handleAddIngredient}>добавить колбасу</button>
            <button type="button" data-ingredient="Сыр" onClick={handleAddIngredient}>добавить сыр</button>
            <button type="button" onClick={handleClear}>clear</button>
        </div>
    );
}
