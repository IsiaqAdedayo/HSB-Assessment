"use client";

import { useState } from "react";

import {
  FilterError,
  FilterForm,
  FilterField,
  PriceInput,
  PaginationButton,
} from "@/app/page.styles";

interface PriceFilterProps {
  initialMinPrice: string;
  initialMaxPrice: string;
  onApply: (minPrice: string, maxPrice: string) => void;
}

export default function PriceFilter({
  initialMinPrice,
  initialMaxPrice,
  onApply,
}: PriceFilterProps) {
  const [minPrice, setMinPrice] = useState(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const min = minPrice === "" ? undefined : Number(minPrice);
    const max = maxPrice === "" ? undefined : Number(maxPrice);

    if (
      (min !== undefined && (!Number.isFinite(min) || min < 0)) ||
      (max !== undefined && (!Number.isFinite(max) || max < 0))
    ) {
      setError("Enter valid, non-negative prices.");
      return;
    }

    if (min !== undefined && max !== undefined && min > max) {
      setError("Minimum price cannot exceed maximum price.");
      return;
    }

    setError("");
    onApply(minPrice.trim(), maxPrice.trim());
  }

  return (
    <div>
      <FilterForm onSubmit={handleSubmit}>
        <FilterField>
          <label htmlFor="minPrice">Minimum price</label>
          <PriceInput
            id="minPrice"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            placeholder="Min (₦)"
            value={minPrice}
            onChange={(event) => setMinPrice(event.target.value)}
          />
        </FilterField>

        <FilterField>
          <label htmlFor="maxPrice">Maximum price</label>
          <PriceInput
            id="maxPrice"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            placeholder="Max (₦)"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
          />
        </FilterField>

        <PaginationButton type="submit">Apply filters</PaginationButton>
      </FilterForm>

      {error && <FilterError role="alert">{error}</FilterError>}
    </div>
  );
}
