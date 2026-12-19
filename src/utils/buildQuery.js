export function buildQuery({ name, status, page }) {
  const params = new URLSearchParams();

  if (name?.trim()) params.set('name', name.trim());
  if (status) params.set('status', status);
  if (page) params.set('page', page);

  return params.toString();
}