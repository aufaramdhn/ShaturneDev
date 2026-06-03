export function splitTechStackInput(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function formatProjectStatus(status: string) {
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
}

export function matchesDashboardQuery(
  record: Record<string, unknown>,
  query: string,
) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return true;
  }

  return Object.values(record).some((value) => {
    if (Array.isArray(value)) {
      return value.join(" ").toLowerCase().includes(normalizedQuery);
    }

    return String(value ?? "").toLowerCase().includes(normalizedQuery);
  });
}
