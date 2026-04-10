import { useState, useMemo } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [currentTab, setCurrentTab] = useState('all');

  const filteredTasks = useMemo(() => {
    if (currentTab === 'all') return tasks;
    if (currentTab === 'active') return tasks.filter(t => !t.completed);
    return tasks.filter(t => t.completed);
  }, [tasks, currentTab]);

  const addTask = (text) => {
    if (currentTab === 'completed') return;
    const newTask = { id: Date.now(), text, completed: false };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const deleteAllCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed));
  };

  return (
    <div className="max-w-135 mx-auto bg-white min-h-screen shadow-2xl rounded-3xl overflow-hidden mt-8">
      <Header />
      <Tabs currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {currentTab !== 'completed' && (
        <AddTaskForm onAdd={addTask} disabled={currentTab === 'completed'} />
      )}

      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        currentTab={currentTab}
      />

      {currentTab === 'completed' && filteredTasks.length > 0 && (
        <div className="px-6 pb-8 flex justify-end">
          <button
            onClick={deleteAllCompleted}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors"
          >
            🗑️ Delete all
          </button>
        </div>
      )}
    </div>
  );
}

export default App;