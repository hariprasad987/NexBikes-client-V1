"use client";

import { useMemo, useState } from "react";

import { BikeImage } from "@/components/ui/bike-image/bike-image";
import { DateField } from "@/components/ui/date-field/date-field";
import { Icon } from "@/components/ui/icon/icon";
import { SelectField } from "@/components/ui/select-field/select-field";
import { TextField } from "@/components/ui/text-field/text-field";
import { fontClasses } from "@/styles/fonts";

import type { AddBikePayload, BikeOption } from "../../types";
import { OnboardingActions } from "../onboarding-actions/onboarding-actions";
import { OnboardingHeader } from "../onboarding-header/onboarding-header";

import styles from "./bike-details-step.module.scss";

type BikeDetailsStepProps = {
  bike: BikeOption;
  isSubmitting?: boolean;
  onAddBike: (payload: AddBikePayload) => void;
  onPrevious: () => void;
  onSkip: () => void;
};

type BikeDetailsErrors = {
  nickname: boolean;
  purchaseDate: boolean;
  selectedYear: boolean;
};

const emptyErrors: BikeDetailsErrors = {
  nickname: false,
  purchaseDate: false,
  selectedYear: false,
};

function isFutureDate(value: string) {
  const selectedDate = new Date(`${value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return !Number.isNaN(selectedDate.getTime()) && selectedDate > today;
}

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function BikeDetailsStep({ bike, isSubmitting = false, onAddBike, onPrevious, onSkip }: BikeDetailsStepProps) {
  const [nickname, setNickname] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [errors, setErrors] = useState<BikeDetailsErrors>(emptyErrors);
  const modelYearOptions = useMemo(
    () => bike.year
      .split(",")
      .map((year) => year.trim())
      .filter((year) => year && year !== "Not specified")
      .map((year) => ({ label: year, value: year })),
    [bike.year],
  );

  function handleAddBike() {
    const nextErrors = {
      nickname: false,
      purchaseDate: Boolean(purchaseDate) && isFutureDate(purchaseDate),
      selectedYear: !selectedYear,
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) return;

    onAddBike({
      bikeId: bike.id,
      nickName: nickname.trim() || `${bike.brand} ${bike.model}`.trim(),
      purchaseDate: purchaseDate || getTodayDate(),
      selectedYear,
      serialNumber: serialNumber.trim(),
    });
  }

  return (
    <section className={styles.step}>
      <OnboardingHeader
        description="Add your bike to your garage to keep its details organised and access them whenever you need."
        title="Add Your Bike"
      />

      <div className={styles.card}>
        <form className={styles.detailsForm} noValidate>
          <TextField
            fieldClassName={styles.detailsField}
            id="bike-nickname"
            info="Used as the friendly name for this bike throughout your garage."
            invalid={errors.nickname}
            label="Bike Nickname (Optional)"
            name="nickname"
            onChange={(event) => {
              setNickname(event.target.value);
              setErrors((current) => ({ ...current, nickname: false }));
            }}
            placeholder="e.g., Mel’s bike"
            value={nickname}
          />
          <TextField
            fieldClassName={styles.detailsField}
            id="bike-serial"
            info="Helps uniquely identify this bike for support, ownership, and service records."
            label="Bike Unique Serial Number (Optional)"
            name="serialNumber"
            onChange={(event) => setSerialNumber(event.target.value)}
            placeholder="e.g.,1234 3492KS82L"
            value={serialNumber}
          />
          <DateField
            className={styles.detailsDate}
            disableFutureDates
            id="purchase-date"
            info="Choose the date you purchased this bike. We use it to plan relevant maintenance reminders."
            invalid={errors.purchaseDate}
            label="Bike Date of Purchase (Optional)"
            name="purchaseDate"
            onValueChange={(value) => {
              setPurchaseDate(value);
              setErrors((current) => ({ ...current, purchaseDate: false }));
            }}
            value={purchaseDate}
          />
          <SelectField
            className={styles.detailsYear}
            info="Choose the model year shown for this bike so we can match compatible parts and maintenance guidance."
            invalid={errors.selectedYear}
            label="Model Year *"
            name="selectedYear"
            onValueChange={(value) => {
              setSelectedYear(value);
              setErrors((current) => ({ ...current, selectedYear: false }));
            }}
            options={modelYearOptions}
            placeholder="Select model year"
            value={selectedYear}
          />
        </form>

        <article className={styles.bikeSummary}>
          <div className={styles.summaryDetails}>
            <h2 className={fontClasses.display}>{bike.brand} {bike.model}</h2>
            <ul className={styles.meta}>
              <li><Icon name="bike-meta-type" size={14} /> {bike.type}</li>
              <li><Icon name="bike-meta-material" size={16} /> {bike.material}</li>
            </ul>
          </div>
          <div className={styles.imageFrame}>
            <BikeImage
              alt={bike.name}
              fill
              priority
              sizes="(max-width: 40rem) calc(100vw - 4rem), 38rem"
              src={bike.image}
            />
          </div>
          <dl className={styles.specifications}>
            <div><dt>Model Year</dt><dd>{selectedYear || bike.year}</dd></div>
            <div><dt>Series</dt><dd>{bike.series || "—"}</dd></div>
            <div><dt>Frame size</dt><dd>{bike.frameSize}</dd></div>
            <div><dt>Wheel size</dt><dd>{bike.wheelSize || "—"}</dd></div>
          </dl>
        </article>
      </div>

      <OnboardingActions
        isSubmitting={isSubmitting}
        onContinue={handleAddBike}
        onPrevious={onPrevious}
        onSkip={onSkip}
        primaryLabel="Add Bike to Garage"
      />
    </section>
  );
}
