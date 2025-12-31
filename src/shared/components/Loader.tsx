import { cn } from "@/lib/utils"
import { Loader2Icon, type LucideProps } from "lucide-react"

const Loader = (props: LucideProps) => (
  <Loader2Icon
    {...props}
    className={cn("size-4 animate-spin", props.className)}
  />
)

export default Loader
