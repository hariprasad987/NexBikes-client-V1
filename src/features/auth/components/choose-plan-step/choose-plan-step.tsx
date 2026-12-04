"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button/button";
import { fontClasses } from "@/styles/fonts";

import { authPlanFeatures } from "../../data";
import { OnboardingHeader } from "../onboarding-header/onboarding-header";

import styles from "./choose-plan-step.module.scss";
import { PlanFeatureIcon, PlanStar } from "./plan-feature-icon";

type ChoosePlanStepProps = {
  onContinueFree: () => void;
};

export function ChoosePlanStep({ onContinueFree }: ChoosePlanStepProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");

  return (
    <section className={styles.step}>
      <OnboardingHeader
        centered
        description="Every path to buying a part stays free. Premium adds more bikes and the full record."
        title="Choose Your Plan"
      />

      <div aria-label="Billing frequency" className={styles.billing} role="group">
        <button aria-pressed={billing === "monthly"} className={billing === "monthly" ? styles.activeBilling : ""} onClick={() => setBilling("monthly")} type="button">Monthly</button>
        <button aria-pressed={billing === "yearly"} className={billing === "yearly" ? styles.activeBilling : ""} onClick={() => setBilling("yearly")} type="button">Yearly · Save 44%</button>
      </div>

      <div className={styles.plans}>
        <article className={styles.freeCard}>
          <div className={styles.planTop}><span>Free</span><span className={styles.startBadge}>Good place to start</span></div>
          <h2 className={fontClasses.display}>One bike, fully looked after</h2>
          <p className={styles.subtitle}>Every part, reminder and buy link stays free.</p>
          <Button className={styles.freeButton} fullWidth onClick={onContinueFree}>Continue with Free</Button>
          <p className={styles.price}><strong>$0</strong> <span>/ forever, no card needed</span></p>
          <ul className={styles.features}>
            {authPlanFeatures.free.map((feature, index) => (
              <li key={feature}><PlanFeatureIcon group="free" index={index} /><span>{feature}</span></li>
            ))}
          </ul>
          <p className={styles.cardFoot}>Buying a part is always free.</p>
        </article>

        <article className={styles.premiumCard}>
          <div className={styles.planTop}><span>Premium</span><span className={styles.premiumBadge}><PlanStar tone="dark" /> PREMIUM</span></div>
          <h2 className={fontClasses.display}>Every bike, full record</h2>
          <p className={styles.subtitle}>For households with more bikes and a full service record.</p>
          <Button className={styles.premiumButton} disabled fullWidth><PlanStar /> Start 14-day free trial</Button>
          <p className={styles.price}>
            <strong>{billing === "yearly" ? "$19.99" : "$2.99"}</strong>
            <span>{billing === "yearly" ? " / year, that is $1.67 a month" : " / month"}</span>
          </p>
          <div className={styles.premiumFeatures}>
            <h3>Everything in Free, plus</h3>
            <ul className={styles.features}>
              {authPlanFeatures.premium.map((feature, index) => (
                <li key={feature}><PlanFeatureIcon group="premium" index={index} /><span>{feature}</span></li>
              ))}
            </ul>
            <span className={styles.comingSoon}>Coming soon</span>
            <ul className={`${styles.features} ${styles.futureFeatures}`}>
              {authPlanFeatures.comingSoon.map((feature, index) => (
                <li key={feature}><PlanFeatureIcon group="future" index={index} /><span>{feature}</span></li>
              ))}
            </ul>
          </div>
          <div className={styles.premiumFoot}>
            <p>Free for 14 days, then {billing === "yearly" ? "$19.99 a year" : "$2.99 a month"}. Cancel any time.</p>
            <button disabled type="button">Restore purchases</button>
          </div>
        </article>
      </div>
    </section>
  );
}
