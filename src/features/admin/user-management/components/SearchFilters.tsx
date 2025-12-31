"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { useTranslations } from "next-intl"
import { Input } from "@/shared/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/shared/components/ui/select"
import { Button } from "@/shared/components/ui/button"
import { Search, X, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"
import type { PureSelectProps } from "@/types/admin.types"
import { useUsersStore } from "@/stores/users-store"
import type { FilterParams } from "@/types/store/users-store.types"

const DEBOUNCE_DELAY = 500 // milliseconds

const SearchFilters: React.FC = () => {
  const filters = useUsersStore((s) => s.filters)
  const setFilters = useUsersStore((s) => s.setFilters)
  const t = useTranslations("AdminPage.filters")

  // Local state for search input (for immediate UI update)
  const [searchValue, setSearchValue] = useState(filters.search)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Sync local state with store when filters change externally (e.g., reset)
  useEffect(() => {
    setSearchValue(filters.search)
  }, [filters.search])

  // Debounce search input updates
  useEffect(() => {
    // Clear previous timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    // Set new timer to update store after delay
    debounceTimerRef.current = setTimeout(() => {
      if (searchValue !== filters.search) {
        setFilters({ search: searchValue })
      }
    }, DEBOUNCE_DELAY)

    // Cleanup on unmount or when searchValue changes
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [searchValue, filters.search, setFilters])

  const hasActiveFilters =
    filters.search !== "" ||
    filters.role !== "all" ||
    filters.gender !== "all" ||
    filters.isVerified !== "all" ||
    filters.isRevoked !== "all"

  const clearAll = () => {
    setSearchValue("")
    setFilters({
      search: "",
      role: "all",
      gender: "all",
      isVerified: "all",
      isRevoked: "all"
    })
  }

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
  }

  const handleSearchClear = () => {
    setSearchValue("")
    setFilters({ search: "" })
  }

  const inputStyles = {
    base: "h-10 pl-10 pr-8 rounded-md w-full text-sm transition-all duration-200",
    background: "bg-background border border-border/30 shadow-sm",
    placeholder: "placeholder:text-muted-foreground/50 placeholder:font-normal"
  }

  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-4">
        {/* Search */}
        <div className="group relative w-[300px] flex-1 sm:max-w-xs">
          <Search className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 text-muted-foreground/50" />
          <Input
            placeholder={t("searchPlaceholder")}
            value={searchValue}
            onChange={(e) => handleSearchChange(e.target.value)}
            className={cn(
              inputStyles.base,
              inputStyles.background,
              inputStyles.placeholder
            )}
          />
          {searchValue && (
            <button
              type="button"
              onClick={handleSearchClear}
              className="-translate-y-1/2 absolute top-1/2 right-2 rounded p-1 transition-all hover:bg-muted active:scale-95"
            >
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="grid flex-1 grid-cols-2 items-end gap-3 sm:flex sm:flex-wrap sm:gap-4">
          <PureSelect
            label={t("labels.role")}
            value={filters.role}
            onValueChange={(value) =>
              setFilters({ role: value as FilterParams["role"] })
            }
            options={[
              { label: t("options.all"), value: "all" },
              { label: t("options.patient"), value: "PATIENT" },
              { label: t("options.admin"), value: "ADMIN" }
            ]}
          />

          <PureSelect
            label={t("labels.gender")}
            value={filters.gender}
            onValueChange={(value) =>
              setFilters({ gender: value as FilterParams["gender"] })
            }
            options={[
              { label: t("options.all"), value: "all" },
              { label: t("options.male"), value: "male" },
              { label: t("options.female"), value: "female" },
              { label: t("options.other"), value: "other" }
            ]}
          />

          <PureSelect
            label={t("labels.verified")}
            value={filters.isVerified}
            onValueChange={(value) =>
              setFilters({ isVerified: value as FilterParams["isVerified"] })
            }
            options={[
              { label: t("options.all"), value: "all" },
              { label: t("options.verifiedOnly"), value: "true" },
              { label: t("options.unverified"), value: "false" }
            ]}
          />

          <PureSelect
            label={t("labels.access")}
            value={filters.isRevoked}
            onValueChange={(value) =>
              setFilters({ isRevoked: value as FilterParams["isRevoked"] })
            }
            options={[
              { label: t("options.all"), value: "all" },
              { label: t("options.revoked"), value: "true" },
              { label: t("options.active"), value: "false" }
            ]}
          />

          {hasActiveFilters && (
            <Button
              variant="ghost"
              onClick={clearAll}
              className="col-span-2 h-9 gap-1 rounded-md border border-primary/30 px-3 font-bold text-primary/80 text-xs hover:bg-primary/10 sm:col-span-1"
            >
              <RotateCcw className="h-3 w-3" />
              {t("reset")}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

const PureSelect = <T extends string>({
  label,
  value,
  onValueChange,
  options
}: PureSelectProps<T>) => {
  const currentLabel = options.find((o) => o.value === value)?.label || value

  return (
    <div className="flex flex-col items-start gap-1.5">
      <span className="ml-0.5 font-bold text-[10px] text-muted-foreground/70 uppercase tracking-wider">
        {label}
      </span>
      <Select
        value={value}
        onValueChange={onValueChange as (v: string) => void}
      >
        <SelectTrigger
          className={cn(
            "h-9 min-w-[100px] rounded-md border border-border/50 px-2 font-semibold text-xs transition-all duration-200 sm:min-w-[110px] sm:px-3",
            "bg-background text-card-foreground hover:border-primary/70 focus:border-primary/70 focus:ring-1 focus:ring-primary/20"
          )}
        >
          <SelectValue>{currentLabel}</SelectValue>
        </SelectTrigger>
        <SelectContent className="min-w-[140px] rounded-s-sm border border-primary bg-popover p-1 shadow-md">
          {options.map((opt) => (
            <SelectItem
              key={opt.value}
              value={opt.value}
              className="cursor-pointer rounded-sm px-1 py-1.5 text-sm transition-colors hover:bg-primary/10 focus:bg-primary/20 focus:text-foreground"
            >
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default SearchFilters
