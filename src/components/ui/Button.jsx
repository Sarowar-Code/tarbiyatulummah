import { cn } from '@/lib/utils'

export function Button({ className, variant = 'default', size = 'default', ...props }) {
  const variants = {
    default: 'bg-madrasa-deepGreen text-white hover:bg-madrasa-deepGreen/90',
    outline: 'border border-madrasa-deepGreen text-madrasa-deepGreen hover:bg-madrasa-deepGreen/10',
    ghost: 'hover:bg-gray-100',
  }

  const sizes = {
    default: 'px-4 py-2',
    sm: 'px-3 py-1.5 text-sm',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <button
      className={cn(
        'rounded-lg font-medium transition-colors',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
}
