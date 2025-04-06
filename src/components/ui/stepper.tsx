import { cn } from "@/lib/utils";

interface StepProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface StepperProps {
  steps: StepProps[];
  currentStep: number;
  className?: string;
}

export const Stepper = ({ steps, currentStep, className }: StepperProps) => {
  if (!steps || steps.length === 0) {
    return null;
  }

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-start justify-between mb-4 gap-2">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center flex-1 min-w-0"
          >
            <div
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-full border-2 shrink-0 transition-colors duration-300",
                currentStep === index
                  ? "bg-background text-orange-500 border-orange-500"
                  : currentStep > index
                  ? "bg-primary/20 border-primary/50 text-primary"
                  : "bg-background border-muted-foreground/30 text-muted-foreground"
              )}
            >
              {step.icon}
            </div>

            <div className="mt-2 text-center">
              <p
                className={cn(
                  "text-sm font-medium transition-colors duration-300",
                  currentStep >= index
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {step.title}
              </p>
              <p className="text-xs text-muted-foreground hidden sm:block truncate">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {steps.length > 1 && (
        <div className="relative mt-2">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted-foreground/20 -translate-y-1/2"></div>
          <div
            className="absolute top-1/2 left-0 h-0.5 bg-orange-500 transition-all duration-300 ease-in-out -translate-y-1/2"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
};

export default Stepper;
