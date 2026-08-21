import type { Person, UpcomingBirthday } from '../types';

export function calculateUpcomingBirthdays(people: Person[]): UpcomingBirthday[] {
  const livingPeople = people.filter((p) => p.livingStatus !== 'deceased');
  const today = new Date();
  const currentYear = today.getFullYear();

  const results: UpcomingBirthday[] = [];

  for (const person of livingPeople) {
    if (!person.birthDate) continue;

    // Parse month and day from strings like "August 25", "Aug 25", or "1995-08-25"
    let birthMonth = -1;
    let birthDay = -1;

    if (person.birthDate.includes('-')) {
      const parts = person.birthDate.split('-');
      birthMonth = parseInt(parts[1], 10) - 1;
      birthDay = parseInt(parts[2], 10);
    } else {
      const parsed = new Date(`${person.birthDate}, ${currentYear}`);
      if (!isNaN(parsed.getTime())) {
        birthMonth = parsed.getMonth();
        birthDay = parsed.getDate();
      }
    }

    if (birthMonth === -1 || birthDay === -1) continue;

    let nextBirthday = new Date(currentYear, birthMonth, birthDay);
    if (nextBirthday.getTime() < today.setHours(0, 0, 0, 0)) {
      nextBirthday = new Date(currentYear + 1, birthMonth, birthDay);
    }

    const diffTime = nextBirthday.getTime() - new Date().setHours(0, 0, 0, 0);
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const birthYearNum = parseInt(person.birthYear, 10);
    const turningAge = !isNaN(birthYearNum) ? nextBirthday.getFullYear() - birthYearNum : undefined;

    results.push({
      memberId: person.id,
      name: person.preferredName || person.firstName,
      date: nextBirthday.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      daysLeft,
      image: person.avatarUrl,
      turningAge,
    });
  }

  return results.sort((a, b) => a.daysLeft - b.daysLeft);
}
