export interface PureSelectProps<T extends string = string> {
  label: string
  value: T
  onValueChange: (v: T) => void
  options: { label: string; value: T }[]
}
