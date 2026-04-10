export default function Tabs({ currentTab, setCurrentTab }) {
    const tabs = [
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active' },
        { id: 'completed', label: 'Completed' },
    ];

    return (
        <div className="flex justify-between border-b border-gray-200 bg-white">
            {tabs.map((tab) => {
                const isActive = currentTab === tab.id;
                const buttonClass = `flex-1 py-5 text-lg font-medium transition-colors relative ${isActive ? 'text-blue-600' : 'text-gray-500'}`;

                return (
                    <button
                        key={tab.id}
                        onClick={() => setCurrentTab(tab.id)}
                        className={buttonClass}
                    >
                        {tab.label}

                        {isActive && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.75 bg-blue-600 mx-auto w-16" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}