import { useState } from 'react'

import {
  Sun,
  Moon,
  Monitor,
  Check,
  X,
  Undo2,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

import {
  Card,
  CardContent,
} from '@/components/ui/card'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

import { useTheme } from '@/hooks/useTheme'

import {
  getAttendanceColor,
  getAttendanceStatus,
} from '@/utils/attendanceColors'

function App() {
  const { theme, setTheme } = useTheme()

  const [percentage, setPercentage] = useState(82)

  const [attendance, setAttendance] = useState<
    'Present' | 'Absent' | 'Unmarked'
  >('Unmarked')

  return (
    <main className="min-h-dvh bg-background">

      <div className="page-enter mx-auto max-w-lg space-y-6 px-5 py-8">

        {/* Brand */}

        <header className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">
            seventy<span className="text-brand">5</span>
          </h1>

          <span className="secondary-text">
            Design system
          </span>
        </header>

        {/* Appearance */}

        <section className="space-y-3">

          <h2 className="section-title">
            Appearance
          </h2>

          <div className="grid grid-cols-3 gap-2">

            <Button
              variant={theme === 'light' ? 'default' : 'outline'}
              onClick={() => setTheme('light')}
              className="h-11"
              aria-pressed={theme === 'light'}
            >
              <Sun />
              Light
            </Button>

            <Button
              variant={theme === 'dark' ? 'default' : 'outline'}
              onClick={() => setTheme('dark')}
              className="h-11"
              aria-pressed={theme === 'dark'}
            >
              <Moon />
              Dark
            </Button>

            <Button
              variant={theme === 'system' ? 'default' : 'outline'}
              onClick={() => setTheme('system')}
              className="h-11"
              aria-pressed={theme === 'system'}
            >
              <Monitor />
              System
            </Button>

          </div>
        </section>

        {/* Attendance preview */}

        <Card className="rounded-2xl shadow-none">
          <CardContent className="space-y-5">

            <div>
              <p className="secondary-text">
                Overall attendance
              </p>

              <h2 className="attendance-value mt-2">
                {percentage}%
              </h2>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="progress-transition h-full rounded-full"
                style={{
                  width: `${percentage}%`,
                  backgroundColor:
                    getAttendanceColor(percentage),
                }}
              />
            </div>

            <div className="flex items-center justify-between">

              <span
                className={
                  percentage < 75
                    ? 'status-danger'
                    : percentage > 85
                      ? 'status-success'
                      : 'status-warning'
                }
              >
                {getAttendanceStatus(percentage)}
              </span>

              <span className="secondary-text">
                80% bunk limit
              </span>

            </div>

            <Separator />

            <div className="space-y-3">
              <Label htmlFor="attendance-preview">
                Test attendance colours
              </Label>

              <input
                id="attendance-preview"
                type="range"
                min="60"
                max="100"
                step="0.5"
                value={percentage}
                onChange={(event) =>
                  setPercentage(Number(event.target.value))
                }
                className="w-full cursor-pointer accent-brand"
              />

            </div>

          </CardContent>
        </Card>

        {/* Attendance controls */}

        <Card className="rounded-2xl shadow-none">
          <CardContent className="space-y-5">

            <div>
              <p className="metadata">
                BCS602 · Theory
              </p>

              <h2 className="section-title mt-1">
                Machine Learning I
              </h2>

              <p className="secondary-text mt-1">
                09:00 AM – 10:00 AM
              </p>
            </div>

            <div className="flex items-center justify-between">

              <span className="secondary-text">
                Attendance
              </span>

              <span
                aria-live="polite"
                className={
                  attendance === 'Present'
                    ? 'status-success'
                    : attendance === 'Absent'
                      ? 'status-danger'
                      : 'secondary-text'
                }
              >
                {attendance}
              </span>

            </div>

            <div className="grid grid-cols-2 gap-3">

              <Button
                onClick={() => setAttendance('Present')}
                variant="outline"
                className="h-11 bg-success-soft text-success"
              >
                <Check />
                Present
              </Button>

              <Button
                onClick={() => setAttendance('Absent')}
                variant="outline"
                className="h-11 bg-danger-soft text-danger"
              >
                <X />
                Absent
              </Button>

            </div>

            {attendance !== 'Unmarked' && (
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => setAttendance('Unmarked')}
              >
                <Undo2 />
                Undo
              </Button>
            )}

          </CardContent>
        </Card>

        {/* Form controls */}

        <section className="space-y-4">

          <h2 className="section-title">
            Form controls
          </h2>

          <div className="space-y-2">
            <Label htmlFor="usn">USN</Label>

            <Input
              id="usn"
              placeholder="Enter your USN"
              className="form-input"
            />
          </div>

          <Button className="primary-button w-full">
            Continue
          </Button>

        </section>

        <footer className="metadata py-5 text-center">
          seventy5 · Design preview
        </footer>

      </div>

    </main>
  )
}

export default App