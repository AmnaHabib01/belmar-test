"use client"
import Loader from "../Loader"
import { Button } from "@/shared/components/ui/button"
import { cn } from "@/lib/utils"
import type React from "react"

interface SubmitButtonProps {
  isSubmitting?: boolean
  children: React.ReactNode
  type?: "submit" | "button" | "reset"
  onClick?: () => void
  className?: string
  disabled?: boolean
  isFullWidth?: boolean
  form?: string
}

const SubmitButton: React.FC<SubmitButtonProps> = ({
  children,
  isSubmitting = false,
  type = "submit",
  onClick,
  className,
  disabled = false,
  isFullWidth = false,
  form
}) => (
  <Button
    type={type}
    disabled={isSubmitting || disabled}
    className={cn("relative w-fit", isFullWidth && "w-full", className)}
    onClick={onClick}
    aria-busy={isSubmitting}
    form={form}
  >
    <span className={cn(isSubmitting && "opacity-0")}>{children}</span>

    {isSubmitting && (
      <div className="absolute inset-0 flex items-center justify-center">
        <Loader className="h-5 w-5" />
      </div>
    )}
  </Button>
)

export default SubmitButton
