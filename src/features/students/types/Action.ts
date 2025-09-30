import StudentCredentials from './StudentCredentials';
import { StudentEdit } from './StudentEdit';

type Action =
| { type: 'students/add', payload: StudentCredentials }
| { type: 'students/delete', payload: string }
| { type: 'students/edit', payload: { id: string, changes: StudentEdit } }
| { type: 'students/registered', payload: string };

export default Action;
