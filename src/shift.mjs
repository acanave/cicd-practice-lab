export function shiftMinutes(startHour, endHour) {
  const elapsedHours = (endHour - startHour + 24) % 24;
  return elapsedHours * 60;
}
