type Action =
| { type: 'sandwich/add', payload: string }
| { type: 'sandwich/clear' };

export default Action;
