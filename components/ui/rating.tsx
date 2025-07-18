import React, { useState, useEffect, useRef } from "react"
import { LucideProps, Star } from "lucide-react"

import { cn } from "@/lib/utils"

const ratingVariants = {
  default: {
    star: "text-foreground",
    emptyStar: "text-muted-foreground",
  },
  destructive: {
    star: "text-red-500",
    emptyStar: "text-red-200",
  },
  yellow: {
    star: "text-yellow-500",
    emptyStar: "text-starEmpty",
  },
}

interface RatingsProps extends React.HTMLAttributes<HTMLDivElement> {
  rating: number
  totalStars?: number
  size?: number
  fill?: boolean
  Icon?: React.ReactElement<{ size?: number, className?: string, onClick: (event: React.MouseEvent<HTMLDivElement>) => void,
        onMouseEnter: (event: React.MouseEvent<HTMLDivElement>) => void, "data-star-index": number }>
  variant?: keyof typeof ratingVariants
  onRatingChange?: (rating: number) => void
}

export const CommentRatings = ({
  rating: initialRating,
  totalStars = 5,
  size = 20,
  fill = true,
  Icon = <Star />,
  variant = "default",
  onRatingChange,
  ...props
}: RatingsProps) => {
   const containerRef = useRef<HTMLDivElement>(null)
  const [hoverRating, setHoverRating] = useState<number | null>(null)
  const [currentRating, setCurrentRating] = useState(initialRating)
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>) => {
    setIsHovering(true)
    const starIndex = parseInt(
      (event.currentTarget as HTMLDivElement).dataset.starIndex || "0"
    )
    setHoverRating(starIndex)
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    setHoverRating(null)
  }

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const starIndex = parseInt(
      (event.currentTarget as HTMLDivElement).dataset.starIndex || "0"
    )
    setCurrentRating(starIndex)
    setHoverRating(null)
    onRatingChange?.(starIndex)
  }

  // ✅ Tracks whether mouse leaves the component (even if React misses onMouseLeave)
  useEffect(() => {
    const handleGlobalMouseMove = (event: MouseEvent) => {
      const container = containerRef.current
      if (!container) return
      const bounds = container.getBoundingClientRect()
      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom

      if (!inside) {
        setHoverRating(null)
      }
    }

    window.addEventListener("mousemove", handleGlobalMouseMove)
    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove)
    }
  }, [])

  const displayRating = hoverRating ?? currentRating
  const fullStars = Math.floor(displayRating)
  const partialStar =
    displayRating % 1 > 0 ? (
      <PartialStar
        fillPercentage={displayRating % 1}
        size={size}
        className={cn(ratingVariants[variant].star)}
        Icon={Icon}
      />
    ) : null

  return (
    <div
      ref={containerRef}
      className={cn("flex w-fit items-center gap-2 ")}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) =>
          <div
            key={i}
            data-star-index={i + 1}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
          >
            {React.cloneElement(Icon, {
              size,
              className: cn(
                fill ? "fill-current stroke-1" : "fill-transparent",
                ratingVariants[variant].star
              ),
              onClick: handleClick,
              onMouseEnter: handleMouseEnter,
              "data-star-index": i + 1,
            })}
          </div>
        )}
        {partialStar}
        {[
          ...Array(Math.max(0, totalStars - fullStars - (partialStar ? 1 : 0))),
        ].map((_, i) =>
          <div
              key={i + fullStars + 1}
              data-star-index={i + fullStars + 1}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={handleClick}
            >
            {React.cloneElement(Icon, {
              key: i + fullStars + 1,
              size,
              className: cn("stroke-3", ratingVariants[variant].emptyStar),
              onClick: handleClick,
              onMouseEnter: handleMouseEnter,
              "data-star-index": i + fullStars + 1,
            })}
          </div>
        )}
      </div>
      {/* <span className="text-muted-foreground">
        Current Rating: {`${currentRating}`}
      </span> */}
    </div>
  )
}

interface PartialStarProps {
  fillPercentage: number
  size: number
  className?: string
  Icon: React.ReactElement<{ size?: number, className?: string, onClick: (event: React.MouseEvent<HTMLDivElement>) => void,
    onMouseEnter: (event: React.MouseEvent<HTMLDivElement>) => void, "data-star-index": number }>
}

const PartialStar = ({ ...props }: PartialStarProps) => {
  const { fillPercentage, size, className, Icon } = props
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      {React.cloneElement(Icon, {
        size,
        className: cn("fill-transparent", className),
      })}
      <div
        style={{
          position: "absolute",
          top: 0,
          overflow: "hidden",
          width: `${fillPercentage * 100}%`,
        }}
      >
        {React.cloneElement(Icon, {
          size,
          className: cn("fill-current", className),
        })}
      </div>
    </div>
  )
}