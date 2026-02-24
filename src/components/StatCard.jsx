import { cn } from '@/lib/utils'
import { Card, CardContent } from './ui/Card'

export function StatCard({ title, value, icon: Icon, trend, className }) {
  return (
    <Card className={cn('', className)}>
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm text-gray-600 mb-1 truncate">{title}</p>
            <p className="text-lg sm:text-2xl font-bold text-gray-900 truncate">{value}</p>
            {trend && (
              <p className="text-xs text-emerald-600 mt-1">{trend}</p>
            )}
          </div>
          {Icon && (
            <div className="p-2 sm:p-3 bg-madrasa-deepGreen/10 rounded-lg shrink-0">
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-madrasa-deepGreen" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
