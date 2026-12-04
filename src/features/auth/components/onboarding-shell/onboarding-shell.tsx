import type { ReactNode } from "react";

import type { OnboardingStepId } from "@/features/auth/types";

import { OnboardingSidebar } from "../onboarding-sidebar/onboarding-sidebar";

import styles from "./onboarding-shell.module.scss";

type OnboardingShellProps = {
  children: ReactNode;
  currentStep: OnboardingStepId;
  wide?: boolean;
};

export function OnboardingShell({ children, currentStep, wide = false }: OnboardingShellProps) {
  return (
    <div className={styles.shell}>
      <OnboardingSidebar currentStep={currentStep} />
      <section aria-label="Signup form" className={`${styles.main} ${wide ? styles.wideMain : ""}`}>
        <div className={`${styles.content} ${wide ? styles.wideContent : ""}`}>{children}</div>
      </section>
    </div>
  );
}
