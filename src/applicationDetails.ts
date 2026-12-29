export type ApplicationDetails = { company: string; role: string; date: string };

function normalize(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

export function hasMatchingApplication(
  applications: readonly ApplicationDetails[],
  draft: ApplicationDetails
) {
  const company = normalize(draft.company);
  const role = normalize(draft.role);
  return applications.some(
    (app) =>
      app.date === draft.date &&
      normalize(app.company) === company &&
      normalize(app.role) === role
  );
}
