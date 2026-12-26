import { cloneElement, isValidElement, type ReactElement, type ReactNode, type Ref } from "react"

import { cn } from "@/lib/utils"

export function InteractiveHoverButton({
  children,
  className,
  buttonRef,
  asChild = false,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { buttonRef?: Ref<HTMLButtonElement>; asChild?: boolean }) {
  const hoverContent = (
    <>
      <div className="flex items-center justify-center gap-2">
        <div className="interactive-hover-change-bg h-2 w-2 rounded-full transition-all duration-300 group-hover:scale-[100.8]"></div>
        <span className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </div>
      <div aria-hidden="true" className="text-primary-foreground absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:-translate-x-5 group-hover:opacity-100">
        <span>{children}</span>
      </div>
    </>
  )
  const buttonClassName = cn("group bg-background relative w-auto cursor-pointer overflow-hidden rounded-full border p-2 px-6 text-center font-semibold", className)

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ className?: string; children?: ReactNode }>
    return cloneElement(child, {
      className: cn(buttonClassName, child.props.className),
      children: hoverContent,
    })
  }

  return (
    <button
      ref={buttonRef}
      className={buttonClassName}
      {...props}
    >
      {hoverContent}
    </button>
  )
}
