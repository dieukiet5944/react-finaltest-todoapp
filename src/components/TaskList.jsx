import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onDelete, currentTab }) {
    if (tasks.length === 0) {
        return (
            <div className="text-center py-20 text-gray-400 text-lg">
                {currentTab === 'completed'
                    ? 'No completed tasks yet'
                    : 'No tasks yet'}
            </div>
        );
    }

    return (
        <div className="divide-y divide-gray-100">
            {tasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    showDelete={currentTab === 'completed'}
                />
            ))}
        </div>
    );
}