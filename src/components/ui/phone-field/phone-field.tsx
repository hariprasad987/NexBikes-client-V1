"use client";

import type { InputHTMLAttributes } from "react";
import { useMemo, useState } from "react";

import { InfoTooltip } from "@/components/ui/info-tooltip/info-tooltip";
import { SearchableSelectField } from "@/components/ui/searchable-select-field/searchable-select-field";
import type { SearchableSelectOption } from "@/components/ui/searchable-select-field/searchable-select-field";

import styles from "./phone-field.module.scss";

type PhoneCountryOption = SearchableSelectOption & {
  callingCode: string;
};

function countryFlag(countryCode: string) {
  const letters = countryCode.toUpperCase();
  return String.fromCodePoint(...Array.from(letters, (letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));
}

type PhoneFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  countries: PhoneCountryOption[];
  defaultCountry: string;
  info?: string;
  invalid?: boolean;
  label: string;
};

export function PhoneField({
  countries,
  defaultCountry,
  id,
  info,
  invalid = false,
  label,
  name,
  ...props
}: PhoneFieldProps) {
  const controlId = id ?? "phone-number";
  const infoId = `${controlId}-info`;
  const [selectedCountry, setSelectedCountry] = useState(defaultCountry);
  const [countrySearch, setCountrySearch] = useState("");
  const selectedCountryOption = countries.find((country) => country.value === selectedCountry);
  const countryOptions = useMemo(() => {
    const query = countrySearch.trim().toLocaleLowerCase();
    return countries
      .filter((country) => !query || country.label.toLocaleLowerCase().includes(query) || country.callingCode.includes(query) || country.value.includes(query))
      .map((country) => ({
        label: `${countryFlag(country.value)} ${country.label}`,
        value: country.value,
      }));
  }, [countries, countrySearch]);

  return (
    <div className={styles.field}>
      <div className={`${styles.labelRow} ${invalid ? styles.invalidLabelRow : ""}`}>
        <label htmlFor={controlId}>{label}</label>
        {info && (
          <InfoTooltip
            id={infoId}
            label={`More information about ${label}`}
            text={info}
          />
        )}
      </div>
      <div className={styles.control}>
        <SearchableSelectField
          className={styles.countrySelect}
          id={`${controlId}-country`}
          label="Country calling code"
          labelHidden
          name={name ? `${name}Country` : undefined}
          onSearchChange={setCountrySearch}
          onValueChange={(country) => { setSelectedCountry(country); setCountrySearch(""); }}
          options={countryOptions}
          searchPlaceholder="Search country or code"
          searchValue={countrySearch}
          selectedContent={selectedCountryOption && (
            <span className={styles.countryValue}>
              <span aria-hidden="true" className={styles.flag}>{countryFlag(selectedCountryOption.value)}</span>
              <span>{selectedCountryOption.callingCode}</span>
              <span className={styles.srOnly}>{selectedCountryOption.label}</span>
            </span>
          )}
          value={selectedCountry}
          invalid={invalid}
        />
        <input
          aria-describedby={info ? infoId : undefined}
          autoComplete="tel-national"
          aria-invalid={invalid || undefined}
          className={`${styles.phoneInput} ${invalid ? styles.invalidInput : ""}`}
          id={controlId}
          inputMode="tel"
          name={name}
          type="tel"
          {...props}
        />
      </div>
    </div>
  );
}
