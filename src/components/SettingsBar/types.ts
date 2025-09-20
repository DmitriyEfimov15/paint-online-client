export interface SettingsBarComponentProps {
    lineWidth: number
    strokeWidth: number
    strokeColor: string
    setLineWidth: (value: number) => void
    setStrokeWidth: (value: number) => void
    setStrokeColor: (value: string) => void
}