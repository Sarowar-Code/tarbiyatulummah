import { cn } from '@/lib/utils'

export function Table({ className, ...props }) {
  return (
    <div className="w-full overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
      <table className={cn('w-full min-w-[640px] border-collapse', className)} {...props} />
    </div>
  )
}

export function TableHeader({ className, ...props }) {
  return (
    <thead className={cn('bg-gray-50', className)} {...props} />
  )
}

export function TableBody({ className, ...props }) {
  return (
    <tbody className={cn('', className)} {...props} />
  )
}

export function TableRow({ className, ...props }) {
  return (
    <tr className={cn('border-b border-gray-200 hover:bg-gray-50 transition-colors', className)} {...props} />
  )
}

export function TableHead({ className, ...props }) {
  return (
    <th className={cn('px-3 sm:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap', className)} {...props} />
  )
}

export function TableCell({ className, ...props }) {
  return (
    <td className={cn('px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-600', className)} {...props} />
  )
}
