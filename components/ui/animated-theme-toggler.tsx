"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { flushSync } from "react-dom"

import { cn } from "@/lib/utils"

export type TransitionVariant =
  | "circle"
  | "square"
  | "triangle"
  | "diamond"
  | "hexagon"
  | "rectangle"
  | "star"

interface AnimatedThemeTogglerProps extends React.ComponentPropsWithoutRef<"button"> {
  /** Duration of the theme transition animation in milliseconds. */
  duration?: number
  /**
   * Shape used for the view-transition clip-path reveal.
   * @default "circle"
   */
  variant?: TransitionVariant
  /** When true, the transition expands from the viewport center instead of the button center. */
  fromCenter?: boolean
  /**
   * Controlled theme value. When provided, the parent owns persistence
   * (e.g. `next-themes`) and this component will not write to localStorage.
   */
  theme?: "light" | "dark"
  /** Called on toggle. Pair with `theme` for controlled usage. */
  onThemeChange?: (theme: "light" | "dark") => void
  iconLayout?: "active" | "slider"
  /** Position percentage at which a drag snaps to the other theme. */
  threshold?: number
}

function polygonCollapsed(point: string, vertexCount: number): string {
  const pairs = Array.from({ length: vertexCount }, () => point).join(", ")
  return `polygon(${pairs})`
}

// All coordinates are percentages of the snapshot reference box: Chrome 150
// renders absolute px clip-path coordinates on ::view-transition-new(root)
// unscaled on fractional display scales (e.g. Windows 150%) for the first
// transition after load, so px values land at the wrong position (#989).
function getThemeTransitionClipPaths(
  variant: TransitionVariant,
  cx: number,
  cy: number,
  maxRadius: number,
  viewportWidth: number,
  viewportHeight: number
): [string, string] {
  const toX = (x: number) => `${(x / viewportWidth) * 100}%`
  const toY = (y: number) => `${(y / viewportHeight) * 100}%`
  const point = (x: number, y: number) => `${toX(x)} ${toY(y)}`
  // circle() percentage radii resolve against hypot(w, h) / sqrt(2) of the reference box.
  const toRadius = (r: number) =>
    `${(r / (Math.hypot(viewportWidth, viewportHeight) / Math.SQRT2)) * 100}%`

  switch (variant) {
    case "circle":
      return [
        `circle(0% at ${point(cx, cy)})`,
        `circle(${toRadius(maxRadius)} at ${point(cx, cy)})`,
      ]
    case "square": {
      const halfW = Math.max(cx, viewportWidth - cx)
      const halfH = Math.max(cy, viewportHeight - cy)
      const halfSide = Math.max(halfW, halfH) * 1.05
      const end = [
        point(cx - halfSide, cy - halfSide),
        point(cx + halfSide, cy - halfSide),
        point(cx + halfSide, cy + halfSide),
        point(cx - halfSide, cy + halfSide),
      ].join(", ")
      return [polygonCollapsed(point(cx, cy), 4), `polygon(${end})`]
    }
    case "triangle": {
      const scale = maxRadius * 2.2
      const dx = (Math.sqrt(3) / 2) * scale
      const verts = [
        point(cx, cy - scale),
        point(cx + dx, cy + 0.5 * scale),
        point(cx - dx, cy + 0.5 * scale),
      ].join(", ")
      return [polygonCollapsed(point(cx, cy), 3), `polygon(${verts})`]
    }
    case "diamond": {
      // Slightly larger than the view-transition circle radius so axis-aligned coverage matches the circle reveal.
      const R = maxRadius * Math.SQRT2
      const end = [
        point(cx, cy - R),
        point(cx + R, cy),
        point(cx, cy + R),
        point(cx - R, cy),
      ].join(", ")
      return [polygonCollapsed(point(cx, cy), 4), `polygon(${end})`]
    }
    case "hexagon": {
      const R = maxRadius * Math.SQRT2
      const verts: string[] = []
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 3
        verts.push(point(cx + R * Math.cos(a), cy + R * Math.sin(a)))
      }
      return [
        polygonCollapsed(point(cx, cy), 6),
        `polygon(${verts.join(", ")})`,
      ]
    }
    case "rectangle": {
      const halfW = Math.max(cx, viewportWidth - cx)
      const halfH = Math.max(cy, viewportHeight - cy)
      const end = [
        point(cx - halfW, cy - halfH),
        point(cx + halfW, cy - halfH),
        point(cx + halfW, cy + halfH),
        point(cx - halfW, cy + halfH),
      ].join(", ")
      return [polygonCollapsed(point(cx, cy), 4), `polygon(${end})`]
    }
    case "star": {
      // Small overscan so the last frames never leave a 1px seam before the transition group ends.
      const R = maxRadius * Math.SQRT2 * 1.03
      const innerRatio = 0.42
      const starPolygon = (radius: number) => {
        const verts: string[] = []
        for (let i = 0; i < 5; i++) {
          const outerA = -Math.PI / 2 + (i * 2 * Math.PI) / 5
          verts.push(
            point(
              cx + radius * Math.cos(outerA),
              cy + radius * Math.sin(outerA)
            )
          )
          const innerA = outerA + Math.PI / 5
          verts.push(
            point(
              cx + radius * innerRatio * Math.cos(innerA),
              cy + radius * innerRatio * Math.sin(innerA)
            )
          )
        }
        return `polygon(${verts.join(", ")})`
      }
      const startR = Math.max(2, R * 0.025)
      return [starPolygon(startR), starPolygon(R)]
    }
    default:
      return [
        `circle(0% at ${point(cx, cy)})`,
        `circle(${toRadius(maxRadius)} at ${point(cx, cy)})`,
      ]
  }
}

export const AnimatedThemeToggler = ({
  className,
  duration = 400,
  variant,
  fromCenter = false,
  theme,
  onThemeChange,
  onClick,
  iconLayout = "active",
  threshold = 50,
  ...props
}: AnimatedThemeTogglerProps) => {
  const shape = variant ?? "circle"
  const isControlled = theme !== undefined
  const [internalIsDark, setInternalIsDark] = useState(false)
  const isDark = isControlled ? theme === "dark" : internalIsDark
  const [sliderPosition, setSliderPosition] = useState(isDark ? 100 : 0)
  const [isDragging, setIsDragging] = useState(false)
  const [isSnapping, setIsSnapping] = useState(false)
  const [snapSequence, setSnapSequence] = useState(0)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const isTransitioningRef = useRef(false)
  const activeAnimRef = useRef<Animation | null>(null)

  const cancelAnim = useCallback(() => {
    activeAnimRef.current?.cancel()
    activeAnimRef.current = null
  }, [])

  useEffect(() => {
    return () => {
      cancelAnim()
      if (!isTransitioningRef.current) return
      isTransitioningRef.current = false
      const root = document.documentElement
      if (root.dataset.magicuiThemeVt !== "active") return
      delete root.dataset.magicuiThemeVt
      root.style.removeProperty("--magicui-theme-toggle-vt-duration")
      root.style.removeProperty("--magicui-theme-vt-clip-from")
    }
  }, [cancelAnim])

  useEffect(() => {
    if (isControlled) return

    const updateTheme = () => {
      setInternalIsDark(document.documentElement.classList.contains("dark"))
    }

    updateTheme()

    const observer = new MutationObserver(updateTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [isControlled])

  useEffect(() => {
    if (isDragging) return
    setIsSnapping(true)
    setSliderPosition(isDark ? 100 : 0)
    setSnapSequence((sequence) => sequence + 1)
  }, [isDark, isDragging])

  const setThemeTo = useCallback((newTheme: "light" | "dark") => {
    const button = buttonRef.current
    const newIsDark = newTheme === "dark"
    if (
      !button ||
      newIsDark === isDark ||
      isTransitioningRef.current ||
      document.documentElement.dataset.magicuiThemeVt === "active"
    )
      return

    let applied = false
    const applyTheme = () => {
      if (applied) return
      applied = true
      // Always sync the class synchronously so the View Transitions API
      // snapshots the new theme inside the startViewTransition callback.
      document.documentElement.classList.toggle("dark", newIsDark)
      if (isControlled) {
        onThemeChange?.(newTheme)
      } else {
        setInternalIsDark(newIsDark)
        try {
          localStorage.setItem("theme", newTheme)
        } catch {
          // Ignore storage access errors (e.g. private browsing or restricted iframes).
        }
      }
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // innerWidth/innerHeight (not visualViewport): percentages must resolve
    // against the snapshot reference box, which includes classic scrollbars.
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    if (
      prefersReducedMotion ||
      typeof document.startViewTransition !== "function" ||
      viewportWidth <= 0 ||
      viewportHeight <= 0
    ) {
      applyTheme()
      return
    }

    let x: number
    let y: number
    if (fromCenter) {
      x = viewportWidth / 2
      y = viewportHeight / 2
    } else {
      const { top, left, width, height } = button.getBoundingClientRect()
      x = left + width / 2
      y = top + height / 2
    }

    const maxRadius = Math.hypot(
      Math.max(x, viewportWidth - x),
      Math.max(y, viewportHeight - y)
    )

    const clipPath = getThemeTransitionClipPaths(
      shape,
      x,
      y,
      maxRadius,
      viewportWidth,
      viewportHeight
    )

    const root = document.documentElement
    root.dataset.magicuiThemeVt = "active"
    root.style.setProperty(
      "--magicui-theme-toggle-vt-duration",
      `${duration}ms`
    )
    // Pin the collapsed clip-path via CSS so Firefox does not paint the new
    // theme unclipped between snapshot and the ready.then() JS animation.
    root.style.setProperty("--magicui-theme-vt-clip-from", clipPath[0])
    const cleanup = () => {
      isTransitioningRef.current = false
      delete root.dataset.magicuiThemeVt
      root.style.removeProperty("--magicui-theme-toggle-vt-duration")
      root.style.removeProperty("--magicui-theme-vt-clip-from")
      cancelAnim()
    }

    isTransitioningRef.current = true
    let transition: ReturnType<Document["startViewTransition"]>
    try {
      transition = document.startViewTransition(() => {
        flushSync(applyTheme)
      })
    } catch {
      cleanup()
      applyTheme()
      return
    }
    if (typeof transition?.finished?.finally === "function") {
      transition.finished.finally(cleanup).catch(() => {})
    } else {
      cleanup()
    }

    const ready = transition?.ready
    if (ready && typeof ready.then === "function") {
      ready
        .then(() => {
          if (!isTransitioningRef.current) return
          const anim = document.documentElement.animate(
            {
              clipPath,
            },
            {
              duration,
              // Star: linear avoids easing overshoot that fights polygon interpolation at t→1; VT group duration is synced above.
              easing: shape === "star" ? "linear" : "ease-in-out",
              fill: "forwards",
              pseudoElement: "::view-transition-new(root)",
            }
          )
          activeAnimRef.current = anim
        })
        .catch(() => {})
    }
  }, [
    shape,
    fromCenter,
    duration,
    isDark,
    isControlled,
    onThemeChange,
    cancelAnim,
  ])

  const toggleTheme = useCallback(() => {
    setThemeTo(isDark ? "light" : "dark")
  }, [isDark, setThemeTo])

  const snapToTheme = useCallback(
    (targetTheme: "light" | "dark") => {
      setIsDragging(false)
      setIsSnapping(true)
      setSliderPosition(targetTheme === "dark" ? 100 : 0)
      setSnapSequence((sequence) => sequence + 1)
      if (targetTheme !== (isDark ? "dark" : "light")) {
        setThemeTo(targetTheme)
      }
    },
    [isDark, setThemeTo]
  )

  const handleSliderMove = useCallback(
    (clientX: number) => {
      const slider = buttonRef.current
      if (!slider) return

      const { left, width } = slider.getBoundingClientRect()
      if (width <= 0) return
      const position = Math.max(0, Math.min(100, ((clientX - left) / width) * 100))
      const snapThreshold = Math.max(0, Math.min(100, threshold))

      if (!isDark && position >= snapThreshold) {
        snapToTheme("dark")
        return
      }
      if (isDark && position <= 100 - snapThreshold) {
        snapToTheme("light")
        return
      }

      setSliderPosition(position)
    },
    [isDark, snapToTheme, threshold]
  )

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0) return
      event.currentTarget.setPointerCapture(event.pointerId)
      setIsSnapping(false)
      setIsDragging(true)
      handleSliderMove(event.clientX)
    },
    [handleSliderMove]
  )

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (isDragging) handleSliderMove(event.clientX)
    },
    [handleSliderMove, isDragging]
  )

  const handlePointerUp = useCallback(() => {
    if (!isDragging) return
    setIsDragging(false)
    setIsSnapping(true)
    setSliderPosition(isDark ? 100 : 0)
    setSnapSequence((sequence) => sequence + 1)
  }, [isDark, isDragging])

  const handleSliderKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      let targetTheme: "light" | "dark" | undefined
      if (event.key === "ArrowLeft" || event.key === "Home") {
        targetTheme = "light"
      } else if (event.key === "ArrowRight" || event.key === "End") {
        targetTheme = "dark"
      } else if (event.key === "Enter" || event.key === " ") {
        targetTheme = isDark ? "light" : "dark"
      }
      if (!targetTheme) return

      event.preventDefault()
      snapToTheme(targetTheme)
    },
    [isDark, snapToTheme]
  )

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      if (event.defaultPrevented) return
      toggleTheme()
    },
    [onClick, toggleTheme]
  )

  if (iconLayout === "slider") {
    return (
      <button
        ref={buttonRef}
        type="button"
        role="slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(sliderPosition)}
        aria-valuetext={sliderPosition >= threshold ? "Dark theme" : "Light theme"}
        {...props}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleSliderKeyDown}
        className={cn(
          "theme-toggle theme-toggler-slider-button",
          isDragging && "is-dragging",
          isSnapping && "is-snapping",
          className
        )}
        data-theme={isDark ? "dark" : "light"}
      >
        <span className="theme-toggler-slider" aria-hidden="true">
          <span className="theme-toggler-slider-side">
            {isDark && <Sun size={15} />}
          </span>
          <span className="theme-toggler-slider-side">
            {!isDark && <Moon size={15} />}
          </span>
          <span
            className="theme-toggler-slider-divider"
            style={{ left: `${16 + sliderPosition * 0.68}%` }}
          >
            <span className="theme-toggler-slider-thumb" key={snapSequence}>
              {isDark ? <Moon size={15} /> : <Sun size={15} />}
            </span>
          </span>
        </span>
      </button>
    )
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-pressed={isDark}
      {...props}
      onClick={handleClick}
      className={cn("theme-toggle", className)}
    >
      {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
      <span className="sr-only">Toggle dark mode</span>
    </button>
  )
}
