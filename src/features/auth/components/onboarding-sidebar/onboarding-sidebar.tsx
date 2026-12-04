import Link from "next/link";

import { Logo } from "@/components/brand/logo/logo";
import { authOnboardingData } from "@/features/auth/data";
import type { OnboardingStepId } from "@/features/auth/types";

import styles from "./onboarding-sidebar.module.scss";
import { OnboardingStepIcon } from "./onboarding-step-icon";

type OnboardingSidebarProps = {
  currentStep: OnboardingStepId;
};

export function OnboardingSidebar({ currentStep }: OnboardingSidebarProps) {
  const steps: { id: OnboardingStepId; label: string }[] = [
    ...authOnboardingData.onboardingSteps.slice(0, 2),
    { id: "plan", label: "Choose Your Plan" },
    ...authOnboardingData.onboardingSteps.slice(2),
  ];

  return (
    <aside className={styles.sidebar}>
      <Logo href="/signup" inverse size="wide" />

      <ol aria-label="Signup progress" className={styles.steps}>
        {steps.map((step) => {
          const isActive = step.id === currentStep;

          return (
            <li
              aria-current={isActive ? "step" : undefined}
              className={`${styles.step} ${isActive ? styles.active : styles.inactive}`}
              key={step.id}
            >
              <OnboardingStepIcon
                className={styles.stepIcon}
                id={step.id}
              />
              <span className={styles.stepLabel}>{step.label}</span>
            </li>
          );
        })}
      </ol>

      <p className={styles.loginPrompt}>
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </aside>
  );
}
