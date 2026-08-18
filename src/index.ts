/* ─── Mud & Brush · Design System ────────────────────────────────────────────
   Built to Brand Guide V2 (brand/Mud & Brush Design V1.pdf).                */

/* Styles. The order lives in styles/all.css, which is also what consumers
   import when using this library from source. */
import './styles/all.css'

/* ── Theme ── */
export { ThemeProvider, useTheme, useOptionalTheme } from './components/ThemeProvider/ThemeProvider'
export type {
  ThemeProviderProps,
  Theme,
  ThemePreference,
  ThemeContextValue,
} from './components/ThemeProvider/ThemeProvider'

/* ── Brand ── */
export { Logo } from './components/Logo/Logo'
export type { LogoProps, Lockup } from './components/Logo/Logo'
export { Roundel } from './components/Roundel/Roundel'
export type { RoundelProps } from './components/Roundel/Roundel'

/* ── Typography ── */
export { Heading } from './components/Heading/Heading'
export type { HeadingProps } from './components/Heading/Heading'
export { Text } from './components/Text/Text'
export type { TextProps } from './components/Text/Text'
export { Eyebrow } from './components/Eyebrow/Eyebrow'
export type { EyebrowProps } from './components/Eyebrow/Eyebrow'
export { Price } from './components/Price/Price'
export type { PriceProps } from './components/Price/Price'

/* ── Layout ── */
export { Stack } from './components/Stack/Stack'
export type { StackProps, Space } from './components/Stack/Stack'
export { Container } from './components/Container/Container'
export type { ContainerProps } from './components/Container/Container'
export { Divider } from './components/Divider/Divider'
export type { DividerProps } from './components/Divider/Divider'

/* ── Surfaces ── */
export { Card } from './components/Card/Card'
export type { CardProps } from './components/Card/Card'
export { ClassCard } from './components/ClassCard/ClassCard'
export type { ClassCardProps, StudioSide } from './components/ClassCard/ClassCard'

/* ── Actions ── */
export { Button } from './components/Button/Button'
export type { ButtonProps } from './components/Button/Button'

/* ── Forms ── */
export { Field, useFieldContext } from './components/Field/Field'
export type { FieldProps, FieldContextValue } from './components/Field/Field'
export { Input } from './components/Input/Input'
export type { InputProps } from './components/Input/Input'
export { Textarea } from './components/Textarea/Textarea'
export type { TextareaProps } from './components/Textarea/Textarea'
export { PasswordInput } from './components/PasswordInput/PasswordInput'
export type { PasswordInputProps } from './components/PasswordInput/PasswordInput'
export { Select } from './components/Select/Select'
export type { SelectProps } from './components/Select/Select'
export { Checkbox } from './components/Checkbox/Checkbox'
export type { CheckboxProps } from './components/Checkbox/Checkbox'
export { Radio } from './components/Radio/Radio'
export type { RadioProps } from './components/Radio/Radio'
export { Switch } from './components/Switch/Switch'
export type { SwitchProps } from './components/Switch/Switch'

/* ── Feedback ── */
export { Chip } from './components/Chip/Chip'
export type { ChipProps } from './components/Chip/Chip'
export { Badge } from './components/Badge/Badge'
export type { BadgeProps } from './components/Badge/Badge'
export { Alert } from './components/Alert/Alert'
export type { AlertProps } from './components/Alert/Alert'

/* ── Utilities ── */
export { cx } from './utils/cx'
