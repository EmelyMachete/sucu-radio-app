export interface Show {
  name: string;
  start: string;
  end: string;
}

export const schedule: Show[] = [
  { name: 'Morning Glory', start: '03:00', end: '06:00' },
  { name: 'Morning After Show', start: '06:00', end: '09:00' },
  { name: 'Mid-day Rush', start: '09:00', end: '12:00' },
  { name: 'Day Dreamers Show', start: '12:00', end: '15:00' },
  { name: 'Afternoon Rush', start: '15:00', end: '18:00' },
  { name: 'Day Dreamers Show', start: '18:00', end: '21:00' },
];

export function getCurrentShow(date = new Date()): Show | undefined {
  const johannesburgTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Johannesburg',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
  const [hours, minutes] = johannesburgTime.split(':').map(Number);
  const currentMinutes = hours * 60 + minutes;

  return schedule.find((show) => {
    const [startHour, startMinute] = show.start.split(':').map(Number);
    const [endHour, endMinute] = show.end.split(':').map(Number);
    return currentMinutes >= startHour * 60 + startMinute && currentMinutes < endHour * 60 + endMinute;
  });
}

export function formatJohannesburgTime(date = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Johannesburg',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}
