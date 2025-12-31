"use client"

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/shared/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/shared/components/ui/select"
import { cn } from "@/lib/utils"
import type { Control, FieldValues, Path } from "react-hook-form"
import { useState } from "react"

interface Option {
  label: string
  value: string
}

interface FormSelectFieldProps<T extends FieldValues> {
  name: Path<T>
  id: string
  label: string
  control: Control<T>
  placeholder?: string
  options: Option[]
  error?: boolean
  disabled?: boolean
  allowEmpty?: boolean
}

const FormSelectField = <T extends FieldValues>({
  name,
  id,
  label,
  control,
  placeholder = "Select an option",
  options,
  error = false,
  disabled = false,
  allowEmpty = false
}: FormSelectFieldProps<T>) => {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="min-w-full! items-start! mt-[0.23rem] flex w-full flex-col gap-2.5">
          <FormLabel htmlFor={id}>
            <span>{label}</span>
          </FormLabel>

          <Select
            value={field.value}
            disabled={disabled}
            onValueChange={(val) => {
              if (val || allowEmpty) field.onChange(val)
            }}
          >
            <FormControl
              className={cn(
                "w-full!",
                !isFocused && error ? "border-red-600" : "border-gray-200"
              )}
            >
              <SelectTrigger
                className="py-[1.1rem]"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>

            <SelectContent className="border-gray-200 bg-white">
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <FormMessage className="ml-2 text-red-600 text-xs" />
        </FormItem>
      )}
    />
  )
}

export default FormSelectField
