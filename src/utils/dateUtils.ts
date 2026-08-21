import type { Person, TimelineEvent } from '../types';

export function formatDate(dateString?: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatTime(timeString?: string): string {
  if (!timeString) return '';
  return timeString;
}

export function generatePersonTimeline(person: Person): TimelineEvent[] {
  const by = Number(person.birthYear) || 1990;
  const currentYear = new Date().getFullYear();

  const events: TimelineEvent[] = [
    {
      year: person.birthYear,
      event: `Born on ${person.birthDate || 'Unknown Date'}${person.birthPlace ? ` in ${person.birthPlace}` : ''}`,
      emoji: '👶',
    },
    { year: String(by + 5), event: 'Started primary school', emoji: '🏫' },
    { year: String(by + 18), event: 'Graduated high school', emoji: '🎓' },
  ];

  if (by + 22 <= currentYear) {
    events.push({ year: String(by + 22), event: 'First career milestone & new adventure', emoji: '💼' });
  }

  if (person.livingStatus === 'deceased' && person.deathDate) {
    const deathYear = person.deathDate.includes(',') 
      ? person.deathDate.split(',')[1].trim()
      : person.deathDate.split('-')[0];
    events.push({
      year: deathYear || '2022',
      event: `Passed away peacefully${person.deathPlace ? ` in ${person.deathPlace}` : ''}. Deeply cherished and remembered.`,
      emoji: '🕊️',
    });
  } else {
    events.push({ year: String(currentYear), event: 'Making treasured memories with family!', emoji: '🌟' });
  }

  return events.sort((a, b) => Number(a.year) - Number(b.year));
}
