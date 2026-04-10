import { useState } from 'react';

export default function AddTaskForm({ onAdd, disabled }) {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim() || disabled) return;
        onAdd(text.trim());
        setText('');
    };

    return (
        <form onSubmit={handleSubmit} className="px-4 pt-4 pb-2 flex gap-3">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="add details"
                className="flex-1 px-5 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 text-lg placeholder-gray-400"
                disabled={disabled}
            />
            <button
                type="submit"
                disabled={disabled || !text.trim()}
                className="px-10 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-colors"
            >
                Add
            </button>
        </form>
    );
}