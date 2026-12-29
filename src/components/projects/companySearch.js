const MIN_LENGTH = 2;

// Companies whose name or number contains the query. Too short a query finds nothing.
export function filterCompanies(companies, query) {
  const term = query.trim().toLowerCase();
  if (term.length < MIN_LENGTH) return [];
  return companies.filter(({ name, number }) => name.toLowerCase().includes(term) || number.includes(term));
}
