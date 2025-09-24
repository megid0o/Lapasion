function Dashboard() {
  const stats = [
    { label: 'Total Students', value: '247', icon: '👥', color: 'blue' },
    { label: 'Active Classes', value: '12', icon: '🏫', color: 'green' },
    { label: 'Today Attendance', value: '89%', icon: '✅', color: 'orange' },
    { label: 'Assignments', value: '24', icon: '📚', color: 'purple' }
  ];

  const students = [
    { name: 'Alex Johnson', grade: '9A', avgGrade: 'A', attendance: '95%' },
    { name: 'Maria Garcia', grade: '9B', avgGrade: 'B+', attendance: '92%' },
    { name: 'James Smith', grade: '10A', avgGrade: 'A-', attendance: '88%' },
    { name: 'Sarah Wilson', grade: '10B', avgGrade: 'B', attendance: '91%' },
    { name: 'Mike Brown', grade: '11A', avgGrade: 'C+', attendance: '85%' }
  ];

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</div>
                <div className="text-gray-600 text-sm mt-1">{stat.label}</div>
              </div>
              <div className="text-3xl">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Students */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Recent Students</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {students.map((student, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">{student.name}</div>
                    <div className="text-sm text-gray-600">Grade: {student.grade}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-800">Avg: {student.avgGrade}</div>
                  <div className="text-sm text-gray-600">Attendance: {student.attendance}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-left hover:bg-gray-50 transition-colors">
          <div className="text-2xl mb-2">➕</div>
          <div className="font-semibold text-gray-800">Add Student</div>
          <div className="text-sm text-gray-600 mt-1">Register new student</div>
        </button>
        
        <button className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-left hover:bg-gray-50 transition-colors">
          <div className="text-2xl mb-2">📊</div>
          <div className="font-semibold text-gray-800">View Reports</div>
          <div className="text-sm text-gray-600 mt-1">Generate reports</div>
        </button>
        
        <button className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-left hover:bg-gray-50 transition-colors">
          <div className="text-2xl mb-2">⚙️</div>
          <div className="font-semibold text-gray-800">Settings</div>
          <div className="text-sm text-gray-600 mt-1">Manage preferences</div>
        </button>
      </div>
    </div>
  );
}

export default Dashboard;