import Link from "next/link";

export interface SearchFilterOption {
  value: string;
  label: string;
}

export interface SearchFilterField {
  name: string;
  label: string;
  value?: string;
  emptyOptionLabel: string;
  options: SearchFilterOption[];
}

interface SearchFilterBarProps {
  heading: string;
  action: string;
  resetHref: string;
  queryValue?: string;
  queryLabel: string;
  queryPlaceholder: string;
  submitLabel: string;
  clearLabel: string;
  hasActiveFilters: boolean;
  resultsSummary?: string;
  filters?: SearchFilterField[];
  note?: string;
}

export function SearchFilterBar({
  heading,
  action,
  resetHref,
  queryValue = "",
  queryLabel,
  queryPlaceholder,
  submitLabel,
  clearLabel,
  hasActiveFilters,
  resultsSummary,
  filters = [],
  note,
}: SearchFilterBarProps) {
  const formKey = JSON.stringify({
    queryValue,
    filters: filters.map((item) => [item.name, item.value ?? ""]),
  });

  return (
    <section aria-labelledby="search-filter-heading">
      <h2 id="search-filter-heading">{heading}</h2>
      {note ? <p>{note}</p> : null}

      <form key={formKey} action={action} method="get">
        <div>
          <label htmlFor="search-query-input">{queryLabel}</label>
          <input
            id="search-query-input"
            name="q"
            type="search"
            defaultValue={queryValue}
            placeholder={queryPlaceholder}
          />
        </div>

        {filters.map((filter) => {
          const selectId = `filter-${filter.name}`;
          return (
            <div key={filter.name}>
              <label htmlFor={selectId}>{filter.label}</label>
              <select
                id={selectId}
                name={filter.name}
                defaultValue={filter.value ?? ""}
              >
                <option value="">{filter.emptyOptionLabel}</option>
                {filter.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          );
        })}

        <div>
          <button type="submit">{submitLabel}</button>{" "}
          {hasActiveFilters ? <Link href={resetHref}>{clearLabel}</Link> : null}
        </div>
      </form>

      {resultsSummary ? (
        <p role="status" aria-live="polite">
          {resultsSummary}
        </p>
      ) : null}
    </section>
  );
}
