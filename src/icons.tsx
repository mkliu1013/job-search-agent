import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Icon({ size = 14, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const LogoIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2.4}>
    <path d="M4 17l5-5 4 4 7-8" />
  </Icon>
)

export const SortIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2}>
    <path d="M3 6h18" />
    <path d="M6 12h12" />
    <path d="M10 18h4" />
  </Icon>
)

export const RemoteIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V21h14V9.5" />
  </Icon>
)

export const HybridIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M7 4 3 8l4 4" />
    <path d="M3 8h13" />
    <path d="m17 20 4-4-4-4" />
    <path d="M21 16H8" />
  </Icon>
)

export const OnsiteIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="5" y="3" width="14" height="18" rx="1.5" />
    <path d="M9 7h1M14 7h1M9 11h1M14 11h1M10 21v-4h4v4" />
  </Icon>
)

export const SalaryIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="2" />
    <circle cx="12" cy="12" r="2.5" />
  </Icon>
)

export const ExternalIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2.4}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Icon>
)

export const PlusIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2.4}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </Icon>
)

export const ChevronDownIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2.4}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
)

export const CloseIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2.2}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Icon>
)

export const AlertIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2.4}>
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
  </Icon>
)

export const CheckIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2.6}>
    <path d="M20 6 9 17l-5-5" />
  </Icon>
)

export const ThumbsDownIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2}>
    <path d="M17 14V2" />
    <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
  </Icon>
)

export const CalendarIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 11h18" />
  </Icon>
)

export const SearchIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Icon>
)

export const NoteIcon = (p: IconProps & { filled?: boolean }) => {
  const { filled, ...rest } = p
  return (
    <Icon {...rest}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      {filled && (
        <>
          <path d="M8 9h8" />
          <path d="M8 13h5" />
        </>
      )}
    </Icon>
  )
}

export const SparkleIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
    <path d="M19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z" />
  </Icon>
)
