"use client"

import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import type { Control, FieldValues, Path } from "react-hook-form"
import { Button } from "@/shared/components/ui/button"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/shared/components/ui/form"
import { Input } from "@/shared/components/ui/input"
import { Textarea } from "@/shared/components/ui/textarea"
import { Link } from "@/i18n/navigation"
import { cn } from "@/lib/utils"

interface FormInputFieldProps<T extends FieldValues> {
  name: Path<T>
  label: string
  control: Control<T>
  placeHolder: string
  type: "email" | "text" | "password" | "date" | "time" | "tel" | "number"
  error: boolean
  disabled?: boolean
  isReadOnly?: boolean
  isTextArea?: boolean
  showReset?: boolean
  resetHref?: string
  resetLabel?: string
}

const FormInputField = <T extends FieldValues>({
  name,
  type,
  control,
  label,
  placeHolder,
  error = false,
  disabled = false,
  isReadOnly = false,
  isTextArea = false,
  showReset = false,
  resetHref = "/forgot-password",
  resetLabel = "Forgot password?"
}: FormInputFieldProps<T>) => {
  const [showPassword, setShowPassword] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="items-start! flex flex-1 flex-col">
          <FormLabel
            htmlFor={name}
            className="block font-medium text-gray-700 text-sm"
          >
            {label}
          </FormLabel>
          <FormControl className="min-w-full">
            <div className="relative">
              {isTextArea ? (
                <Textarea
                  disabled={disabled}
                  placeholder={placeHolder}
                  readOnly={isReadOnly}
                  className={cn(
                    type === "password" && "pr-10",
                    !isFocused && error && "border-red-600",
                    "max-h-40"
                  )}
                  rows={10}
                  {...field}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                />
              ) : (
                <Input
                  id={name}
                  type={
                    type === "password" && !showPassword
                      ? "password"
                      : type === "password" && showPassword
                        ? "text"
                        : type
                  }
                  disabled={disabled}
                  placeholder={placeHolder}
                  readOnly={isReadOnly}
                  className={cn(
                    type === "password" && "pr-10",
                    !isFocused && error && "border-red-600"
                  )}
                  onKeyDown={(e) => {
                    if (type === "number") {
                      const blocked = ["e", "E", "+", "-"]
                      if (blocked.includes(e.key)) {
                        e.preventDefault()
                      }
                    }
                  }}
                  {...field}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                />
              )}
              {type === "password" && !isTextArea && (
                <Button
                  type="button"
                  variant="ghost"
                  className="-translate-y-1/2 absolute top-1/2 right-2 h-7 w-7 p-2 hover:bg-gray-200"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={disabled}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-500" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-500" />
                  )}
                </Button>
              )}
            </div>
          </FormControl>
          <FormMessage className="ml-2 text-red-600 text-xs" />
          {showReset && (
            <div className="mt-1 self-end text-right text-primary text-xs">
              <Link
                href={resetHref}
                className="font-medium hover:underline"
                tabIndex={0}
              >
                {resetLabel}
              </Link>
            </div>
          )}
        </FormItem>
      )}
    />
  )
}

export default FormInputField
