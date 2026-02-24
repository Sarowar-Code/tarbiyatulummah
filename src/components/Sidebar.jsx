import { LayoutDashboard, Users, DollarSign, Calendar, BookOpen, User, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const adminMenuItems = [
  { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
  { id: 'students', label: 'ছাত্র তালিকা', icon: Users },
  { id: 'fees', label: 'ফি আদায়', icon: DollarSign },
  { id: 'attendance', label: 'হাজিরা', icon: Calendar },
  { id: 'library', label: 'কুতুবখানা', icon: BookOpen },
]

export function Sidebar({ activeView, onViewChange, currentRole = 'admin', isOpen, onClose }) {
  const menuItems = currentRole === 'admin' ? adminMenuItems : []

  const handleNavClick = (view) => {
    onViewChange(view)
    onClose?.()
  }

  const sidebarContent = (
    <>
      <div className="flex items-center justify-between mb-8 lg:block">
        <div>
          <h1 className="text-xl font-bold mb-2">তarbiyatul Ummah</h1>
          <p className="text-sm text-emerald-200">মাদ্রাসা ব্যবস্থাপনা</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden p-2 rounded-lg hover:bg-emerald-700/50 text-white"
          aria-label="মেনু বন্ধ করুন"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left',
                isActive
                  ? 'bg-emerald-600 text-white'
                  : 'text-emerald-100 hover:bg-emerald-700/50'
              )}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-8 pt-8 border-t border-emerald-700">
        <button
          onClick={() => handleNavClick(currentRole === 'admin' ? 'student-portal' : 'admin')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-emerald-100 hover:bg-emerald-700/50 transition-colors text-left"
        >
          <User className="w-5 h-5 shrink-0" />
          <span className="font-medium">
            {currentRole === 'admin' ? 'ছাত্র পোর্টাল' : 'অ্যাডমিন পোর্টাল'}
          </span>
        </button>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar: drawer on mobile, static on desktop */}
      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-50 w-64 bg-madrasa-deepGreen text-white min-h-screen p-6 transition-transform duration-300 ease-out',
          'lg:translate-x-0 lg:flex lg:flex-col',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {sidebarContent}
      </aside>
    </>
  )
}
