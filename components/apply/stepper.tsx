import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { applicationFormSteps } from "@/lib/mock-data"

interface StepperProps {
  currentStep: number
}

export function Stepper({ currentStep }: StepperProps) {
  return (
    <nav aria-label="Application progress" className="w-full">
      {/* Desktop stepper */}
      <ol className="hidden md:flex items-center">
        {applicationFormSteps.map((step, index) => {
          const isCompleted = currentStep > step.id
          const isCurrent = currentStep === step.id
          const isLast = index === applicationFormSteps.length - 1

          return (
            <li
              key={step.id}
              className={cn("flex items-center", !isLast && "flex-1")}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
                    isCompleted
                      ? "border-emerald-500 bg-emerald-500 text-primary-foreground"
                      : isCurrent
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground"
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    step.id
                  )}
                </div>
                <div className="hidden lg:block">
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      isCurrent ? "text-foreground" : isCompleted ? "text-emerald-700" : "text-muted-foreground"
                    )}
                  >
                    {step.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "mx-4 h-0.5 flex-1",
                    isCompleted ? "bg-emerald-500" : "bg-border"
                  )}
                />
              )}
            </li>
          )
        })}
      </ol>

      {/* Mobile stepper */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-foreground">
            Step {currentStep} of {applicationFormSteps.length}
          </span>
          <span className="text-sm text-muted-foreground">
            {applicationFormSteps[currentStep - 1]?.title}
          </span>
        </div>
        <div className="flex gap-1.5">
          {applicationFormSteps.map((step) => (
            <div
              key={step.id}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                currentStep > step.id
                  ? "bg-emerald-500"
                  : currentStep === step.id
                    ? "bg-primary"
                    : "bg-border"
              )}
            />
          ))}
        </div>
      </div>
    </nav>
  )
}
