import { Monitor, Moon, Palette as PaletteIcon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PALETTES, useTheme, type ThemeMode } from '@/theme/ThemeProvider'
import { cn } from '@/lib/utils'

const MODES: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
]
const SWATCH: Record<string, string> = { indigo: 'bg-indigo-500', emerald: 'bg-emerald-500', rose: 'bg-rose-500', amber: 'bg-amber-500' }

export function ThemeSwitcher() {
  const { mode, palette, setMode, setPalette } = useTheme()
  return (
    <div className="flex items-center gap-1" role="group" aria-label="Theme">
      {MODES.map(({ id, label, icon: Icon }) => (
        <Button key={id} variant={mode === id ? 'default' : 'ghost'} size="icon" className="size-8" aria-label={`${label} mode`} aria-pressed={mode === id} onClick={() => setMode(id)}>
          <Icon />
        </Button>
      ))}
      <PaletteIcon className="ml-2 size-4 text-muted-foreground" aria-hidden />
      {PALETTES.map((p) => (
        <button key={p} type="button" aria-label={`${p} palette`} aria-pressed={palette === p} onClick={() => setPalette(p)}
          className={cn('size-5 rounded-full ring-offset-2 ring-offset-background', SWATCH[p], palette === p && 'ring-2 ring-foreground')} />
      ))}
    </div>
  )
}
