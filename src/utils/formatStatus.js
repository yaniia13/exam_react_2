export function formatStatus(status) {
  const statuses = {
    alive: 'Живий',
    dead: 'Мертвий',
    unknown: 'Невідомий',
  };

  return statuses[status] ?? 'Невідомо';
}