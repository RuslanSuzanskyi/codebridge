import type { FC, SVGProps } from "react"

interface IconProps extends SVGProps<SVGSVGElement> {
  name: string
  size?: number
  color?: string
}

const Icon: FC<IconProps> = ({ name, size = 24, color = "currentColor", ...props }) => (
  <svg
    width={size}
    height={size}
    fill={color}
    {...props}
  >
    <use href={`#${name}`} />
  </svg>
)

export default Icon
