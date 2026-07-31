import { type ReactNode, forwardRef } from 'react'
import { useMagnetic } from '@/hooks/useMagnetic'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'
type Size = 'sm' | 'md' | 'lg'

type BaseProps = {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  icon?: ReactNode
  
  trailingIcon?: ReactNode
  magneticStrength?: number
}

type ButtonProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { href?: undefined }
type AnchorProps = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & { href: string }

type Props = ButtonProps | AnchorProps

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-[0.8rem] gap-1.5',
  md: 'px-6 py-3 text-[0.9rem] gap-2',
  lg: 'px-8 py-4 text-[0.95rem] gap-2.5',
}


export const MagneticButton = forwardRef<HTMLElement, Props>(function MagneticButton(
  { children, variant = 'primary', size = 'md', className, icon, trailingIcon, magneticStrength = 0.32, ...rest },
  _ref,
) {
  const magneticRef = useMagnetic<HTMLDivElement>(magneticStrength, 60)

  const variants: Record<Variant, string> = {
    primary: 'text-white border-transparent',
    secondary: 'text-white glass border-white/12 hover:border-[rgb(var(--accent-rgb)/0.5)]',
    outline: 'text-fog bg-transparent border-white/15 hover:border-[rgb(var(--accent3-rgb)/0.6)] hover:text-white',
    ghost: 'text-smoke border-transparent hover:text-white hover:bg-white/5',
  }

  const inner = (
    <>
      {}
      {variant === 'primary' && (
        <span
          aria-hidden
          className="absolute inset-0 -z-10 bg-[length:200%_100%] bg-[position:0%_50%] transition-[background-position] duration-700 ease-out group-hover:bg-[position:100%_50%]"
          style={{
            background:
              'linear-gradient(100deg, rgb(var(--accent-rgb)), rgb(var(--accent2-rgb)) 45%, rgb(var(--accent3-rgb)) 75%, rgb(var(--accent-rgb)))',
            backgroundSize: '220% 100%',
          }}
        />
      )}

      {}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[120%]"
      />

      {icon && <span className="relative transition-transform duration-300 group-hover:-rotate-12">{icon}</span>}
      <span className="relative">{children}</span>
      {trailingIcon && (
        <span className="relative transition-transform duration-300 group-hover:translate-x-1">{trailingIcon}</span>
      )}
    </>
  )

  const classes = cn(
    'group border-anim relative inline-flex items-center justify-center overflow-hidden rounded-full border',
    'font-display font-semibold tracking-tight',
    'transition-[transform,box-shadow,color,border-color] duration-400 ease-out',
    'hover:shadow-[0_0_40px_-8px_rgb(var(--accent-rgb)/0.75)] active:scale-[0.97]',
    sizes[size],
    variants[variant],
    className,
  )

  return (
    <div ref={magneticRef} className="inline-block will-change-transform">
      {'href' in rest && rest.href !== undefined ? (
        <a
          className={classes}
          {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
          {...(rest.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {inner}
        </a>
      ) : (
        <button className={classes} type="button" {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
          {inner}
        </button>
      )}
    </div>
  )
})
