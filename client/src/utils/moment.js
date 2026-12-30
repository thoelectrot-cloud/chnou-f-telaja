// Small things that depend on the time of day.
export function mealNow(hour = new Date().getHours()) {
  if (hour < 11) return 'ftor';
  if (hour < 16) return 'ghda';
  if (hour < 19) return 'kaskrot';
  return '3cha';
}

export function greetingNow(date = new Date()) {
  if (date.getDay() === 5) return 'friday';
  return date.getHours() < 12 ? 'morning' : 'evening';
}
