import type { SVGProps } from 'react'

/** Custom speech-bubble reply icon so Reply stays distinct from Undo's curved arrow. */
export function NativeChatReplyIcon({
  className,
  'aria-hidden': ariaHidden = true,
  ...props
}: SVGProps<SVGSVGElement>): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={ariaHidden}
      className={className}
      {...props}
    >
      <path d="M5.5 4h13A2.5 2.5 0 0 1 21 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-4.8 3.4A.65.65 0 0 1 3 19.9V6.5A2.5 2.5 0 0 1 5.5 4Z" />
      <path d="m11.5 8.2-3 2.4 3 2.4" />
      <path d="M8.8 10.6h4.7a2.5 2.5 0 0 1 2.5 2.5v.7" />
    </svg>
  )
}
