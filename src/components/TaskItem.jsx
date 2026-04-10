export default function TaskItem({ task, onToggle, onDelete, showDelete }) {
    return (
        <div className="group flex items-center gap-4 px-4 py-4 hover:bg-slate-50 transition-colors border-b border-gray-100 last:border-b-0">

            <div
                onClick={() => onToggle(task.id)}
                className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center cursor-pointer transition-all shrink-0
          ${task.completed
                        ? 'bg-blue-600 border-blue-600'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
            >
                {task.completed && (
                    <span className="text-white text-[19px] leading-none font-bold">✓</span>
                )}
            </div>

            <span className={`flex-1 text-[17px] ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                {task.text}
            </span>

            {showDelete && (
                <button
                    onClick={() => onDelete(task.id)}
                    className="text-gray-400 hover:text-red-500 text-1xl transition-all p-1 rounded-md hover:bg-red-50"
                >
                    🗑️
                </button>
            )}
        </div>
    );
}