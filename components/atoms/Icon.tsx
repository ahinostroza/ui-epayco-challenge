import { type SVGProps } from 'react'

type IconSize = 'sm' | 'md' | 'lg' | 'xl'

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: IconSize
}

const sizeMap: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
}

function IconWrapper({ size = 'md', className = '', children, ...props }: IconProps & { children: React.ReactNode }) {
  const dimension = sizeMap[size]
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`flex-shrink-0 ${className}`}
      {...props}
    >
      {children}
    </svg>
  )
}

export function PlusIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </IconWrapper>
  )
}

export function SearchIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </IconWrapper>
  )
}

export function EditIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </IconWrapper>
  )
}

export function TrashIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </IconWrapper>
  )
}

export function EyeIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </IconWrapper>
  )
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <polyline points="15 18 9 12 15 6" />
    </IconWrapper>
  )
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <polyline points="9 18 15 12 9 6" />
    </IconWrapper>
  )
}

export function XIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </IconWrapper>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <polyline points="20 6 9 17 4 12" />
    </IconWrapper>
  )
}

export function AlertCircleIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </IconWrapper>
  )
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </IconWrapper>
  )
}

export function UserIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </IconWrapper>
  )
}

export function HomeIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </IconWrapper>
  )
}

export function FileTextIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </IconWrapper>
  )
}

export function SparklesIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z" />
    </IconWrapper>
  )
}
