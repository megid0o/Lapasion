function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'students', icon: '👥', label: 'Students' },
    { id: 'grades', icon: '📝', label: 'Grades' },
    { id: 'schedule', icon: '📅', label: 'Schedule' },
    { id: 'attendance', icon: '✅', label: 'Attendance' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen p-4">
      <div className="text-xl font-bold mb-8 flex items-center space-x-2 text-gray-800">
        <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white">
          <span className="font-bold">SJ</span>
        </div>
        <span>School Journal</span>
      </div>
      
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
              activeTab === item.id 
                ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;