import React, { JSX } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState } from '../../store';
import styles from './Counter.module.css';

export default function Counter(): JSX.Element {
    const dispatch = useDispatch();

    function handlePlus(): void {
        // useDispatch - как set
        dispatch({ type: 'counter/plus', payload: 1 });
    }

    function handlePlusTen(): void {
        dispatch({ type: 'counter/plus', payload: 10 });
    }

    function handleMinus(): void {
        dispatch({ type: 'counter/minus', payload: 1 });
    }

    function handleMinusTen(): void {
        dispatch({ type: 'counter/minus', payload: 10 });
    }

    function handleReset(): void {
        dispatch({ type: 'counter/reset' });
    }

    // useSelector - как get
    const counter = useSelector((state: RootState) => state.counter.value);

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Counter</h2>
            <div className={styles.block}>
                <button type="button" onClick={handleMinus} className={`${styles.btn} ${styles.symbol}`}>-</button>
                <span className={styles.counter}>{counter}</span>
                <button type="button" onClick={handlePlus} className={`${styles.btn} ${styles.symbol}`}>+</button>
            </div>

            <div className={styles.block}>
                <button type="button" onClick={handleMinusTen} className={styles.btn}>minus 10</button>
                <button type="button" onClick={handleReset} className={`${styles.btn} ${styles.reset}`}>reset</button>
                <button type="button" onClick={handlePlusTen} className={styles.btn}>plus 10</button>
            </div>
            <Link className={styles.link} to="/">На главную страницу</Link>
            {/* <span className={styles.counter}>Age: {age}</span> */}
            {/* <button
                  type="button"
                  onClick={handleAge}
                  className={`${styles.btn} ${styles.reset} ${styles.age}`}
                >Grow up
                </button> */}
        </div>
    );
}
