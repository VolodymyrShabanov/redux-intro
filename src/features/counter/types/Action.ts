type Action =
| { type: 'counter/plus', payload: number }
| { type: 'counter/minus', payload: number }
| { type: 'counter/reset' };

export default Action;
