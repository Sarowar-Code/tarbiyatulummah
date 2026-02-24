import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Sidebar } from './components/Sidebar'
import { AdminDashboard } from './pages/AdminDashboard'
import { StudentManagement } from './pages/StudentManagement'
import { StudentPortal } from './pages/StudentPortal'
import { FeeCollection } from './pages/FeeCollection'
import { Attendance } from './pages/Attendance'
import { Library } from './pages/Library'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [currentRole, setCurrentRole] = useState('admin')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleViewChange = (view) => {
    if (view === 'student-portal') {
      setCurrentRole('student')
      setActiveView('student-portal')
    } else if (view === 'admin') {
      setCurrentRole('admin')
      setActiveView('dashboard')
    } else {
      setActiveView(view)
    }
  }

  const renderContent = () => {
    if (currentRole === 'student') {
      return <StudentPortal />
    }

    switch (activeView) {
      case 'dashboard':
        return <AdminDashboard />
      case 'students':
        return <StudentManagement />
      case 'fees':
        return <FeeCollection />
      case 'attendance':
        return <Attendance />
      case 'library':
        return <Library />
      default:
        return <AdminDashboard />
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        activeView={activeView}
        onViewChange={handleViewChange}
        currentRole={currentRole}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-200 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            aria-label="মেনু খুলুন"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 truncate">তarbiyatul Ummah</h1>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}

export default App
