import { cn } from '@/lib/utils'

export function Card({ className, ...props }) {
  return (
    <div
      className={cn('bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6', className)}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }) {
  return (
    <div className={cn('mb-4', className)} {...props} />
  )
}

export function CardTitle({ className, ...props }) {
  return (
    <h3 className={cn('text-base sm:text-lg font-semibold text-gray-900', className)} {...props} />
  )
}

export function CardContent({ className, ...props }) {
  return (
    <div className={cn('', className)} {...props} />
  )
}
