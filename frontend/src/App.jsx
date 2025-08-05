import TaskList from './components/TaskList';
import NoteList from './components/NoteList';

function App() {
  return (
    <div className="container">
      <h1 className='taxt-center'>Task Management</h1>
      <TaskList />
      <NoteList />
    </div>
  );
}

export default App;
