"use client"

import type { Control, FieldValues, Path } from "react-hook-form"
import {
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormControl
} from "@/shared/components/ui/form"

import PhoneInput from "react-phone-number-input/react-hook-form"
import "react-phone-number-input/style.css"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface FormPhoneInputProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  label: string
  placeholder?: string
  error?: boolean
  disabled?: boolean
}

const FormPhoneInput = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder = "Enter phone number",
  error = false,
  disabled = false
}: FormPhoneInputProps<T>) => {
  const [focused, setFocused] = useState(false)

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex w-full flex-1 flex-col">
          <FormLabel className="block font-medium text-gray-700 text-sm">
            {label}
          </FormLabel>

          {/* Focus ring wrapper */}
          <FormControl>
            <div
              className={cn(
                "rounded-md border bg-transparent px-2 transition-all",
                focused && "border-ring ring-[0.5px] ring-ring/50",
                !focused && error && "border-red-600 ring-red-300"
              )}
            >
              <PhoneInput
                {...field}
                defaultCountry="US"
                placeholder={placeholder}
                disabled={disabled}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className={cn(
                  "h-8.5! w-full bg-transparent px-1 py-0! text-base md:text-sm",
                  "border-none outline-none ring-0 focus:border-none! focus:outline-none! focus:ring-0!",
                  "focus-within:border-none! focus-within:outline-none! focus-within:ring-0!"
                )}
              />
            </div>
          </FormControl>

          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default FormPhoneInput
