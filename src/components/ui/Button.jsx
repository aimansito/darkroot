import clsx from 'clsx'

export function Button({ children, variant = 'default', size = 'sm', className, ...props }) {
  return (
    <button
      className={clsx(
        'font-mono tracking-wide transition-all duration-100 cursor-pointer',
        size === 'sm' && 'text-[9px] px-3 py-1.5',
        size === 'md' && 'text-[10px] px-4 py-2',
        size === 'xs' && 'text-[8px] px-2 py-1',
        variant === 'default' && 'border border-dr-bd2 text-dr-t3 hover:border-dr-bd3 hover:text-dr-t1 hover:bg-dr-bg3 rounded-sm',
        variant === 'primary' && 'border border-dr-g4 text-dr-green bg-dr-g5 hover:bg-dr-g4 rounded-sm',
        variant === 'ghost'   && 'text-dr-t4 hover:text-dr-t1 hover:bg-dr-bg3 rounded-sm',
        variant === 'danger'  && 'border border-red-900/60 text-red-400 hover:bg-red-950/30 rounded-sm',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
