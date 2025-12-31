"use client"

import { Slottable } from "@radix-ui/react-slot"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import * as React from "react"
import { useTabObserver } from "@/hooks/use-tab-observer"
import { cn } from "@/lib/utils"

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      className={cn("flex flex-col gap-2", className)}
      data-slot="tabs"
      {...props}
    />
  )
}

function TabsList({
  children,
  className,
  wrapperClassName,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & {
  wrapperClassName?: string
}) {
  const [lineStyle, setLineStyle] = React.useState({ width: 0, left: 0 })
  const listWrapperRef = React.useRef<HTMLDivElement>(null)

  const { mounted, listRef } = useTabObserver({
    onActiveTabChange: (_, activeTab) => {
      const { offsetWidth: width, offsetLeft: left } = activeTab
      setLineStyle({ width, left })

      const listWrapper = listWrapperRef.current
      if (listWrapper) {
        const containerWidth = listWrapper.clientWidth
        const scrollPosition = left - containerWidth / 2 + width / 2

        listWrapper.scrollTo({
          left: scrollPosition,
          behavior: "smooth"
        })
      }
    }
  })

  return (
    <div
      className={cn(
        "relative grid overflow-x-auto overflow-y-hidden overscroll-contain",
        wrapperClassName
      )}
      ref={listWrapperRef}
    >
      <TabsPrimitive.List
        className={cn(
          "group/tab-list relative flex h-12 items-center gap-6 whitespace-nowrap border-b",
          className
        )}
        data-slot="tabs-list"
        ref={listRef}
        {...props}
      >
        <Slottable>{children}</Slottable>

        {/* Floating Bg */}
        <div
          aria-hidden="true"
          className={cn(
            "-bottom-px absolute left-0 h-0.5 bg-primary opacity-0 transition-all duration-300 group-has-[[data-state=active]]/tab-list:opacity-100",
            { hidden: !mounted }
          )}
          style={{
            transform: `translate3d(${lineStyle.left}px, 0, 0)`,
            width: `${lineStyle.width}px`,
            transitionTimingFunction: "cubic-bezier(0.65, 0, 0.35, 1)"
          }}
        />
      </TabsPrimitive.List>
    </div>
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "group/tab-item h-full text-muted-foreground text-sm outline-none",
        "flex items-center justify-center gap-1.5",
        "transition duration-200 ease-out",
        // focus
        "focus:outline-none",
        // active
        "data-[state=active]:text-foreground",
        className
      )}
      data-slot="tabs-trigger"
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn("flex-1 outline-none", className)}
      data-slot="tabs-content"
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
