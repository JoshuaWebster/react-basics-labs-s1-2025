import './App.css';
import Task from './components/Task';


function App() {
  return (
    <div className="container">
      <h1>Tasky</h1>
      <Task title="Dishes" deadline="Today" description="Wash dishes and put in cupboard">
      </Task>
      <Task title="Laundry" deadline="Tomorrow" description="Remove from washing machine and place in dryer" />
      <Task title="Tidy" deadline="Today" description="Clean room and hoover floors" />


    </div>
  );
}

export default App;
