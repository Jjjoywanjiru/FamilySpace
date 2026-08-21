export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  birthYear: string;
  birthDate: string;
  image: string;
  bio: string;
  color: string;
  ringColor: string;
  badges: ("birthday" | "notes" | "voice" | "memorial")[];
  isMe?: boolean;
}

export interface UpcomingBirthday {
  memberId: string;
  name: string;
  date: string;
  daysLeft: number;
  image: string;
}

export interface FamilyEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  emoji: string;
  tasks: string[];
  color: string;
  ringColor: string;
  rsvped: boolean;
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  date: string;
  emoji: string;
  person: string;
  color: string;
}

export interface PhotoAlbum {
  id: string;
  url: string;
  albumName: string;
  count: number;
}

export interface VoiceNote {
  id: string;
  title: string;
  duration: string;
  date: string;
  bars: number[];
}

export interface TimelineEvent {
  year: string;
  event: string;
  emoji: string;
}

export interface Note {
  id: string;
  title: string;
  body: string;
  date: string;
  color: string;
}

export const familyMembers: FamilyMember[] = [
  {
    id: "1",
    name: "Grandpa Henry",
    relationship: "Grandfather",
    birthYear: "1940",
    birthDate: "March 15",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad9cf4fc36b?w=120&h=120&fit=crop&auto=format",
    bio: "A gentle soul who loved woodworking and telling stories by the fire. Left us in 2022 but lives on in our hearts.",
    color: "#FFF4DD",
    ringColor: "#FFAA33",
    badges: ["memorial"],
  },
  {
    id: "2",
    name: "Grandma Rose",
    relationship: "Grandmother",
    birthYear: "1943",
    birthDate: "June 22",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&auto=format",
    bio: "Famous for her apple pie and warm hugs. Still tending her garden at 81 and beating everyone at Scrabble.",
    color: "#FFF0F7",
    ringColor: "#F47BAA",
    badges: ["notes", "birthday"],
  },
  {
    id: "3",
    name: "Dad Michael",
    relationship: "Father",
    birthYear: "1968",
    birthDate: "September 8",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&auto=format",
    bio: "Civil engineer with a heart of gold. Loves weekend hiking, barbecues, and telling absolutely terrible puns.",
    color: "#E5F4FF",
    ringColor: "#5AADE0",
    badges: ["voice"],
  },
  {
    id: "4",
    name: "Mom Sarah",
    relationship: "Mother",
    birthYear: "1970",
    birthDate: "November 30",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&auto=format",
    bio: "Retired teacher turned watercolour artist. Grows the most beautiful roses and makes the best chai.",
    color: "#E8F9F0",
    ringColor: "#52C78A",
    badges: ["birthday"],
  },
  {
    id: "5",
    name: "Aunt Clara",
    relationship: "Aunt",
    birthYear: "1972",
    birthDate: "February 14",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&auto=format",
    bio: "Adventurous traveller who has visited 42 countries. Always brings the most unexpected and wonderful gifts.",
    color: "#F0ECFF",
    ringColor: "#9B7FE8",
    badges: [],
  },
  {
    id: "6",
    name: "Lily",
    relationship: "You",
    birthYear: "1995",
    birthDate: "July 4",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&auto=format",
    bio: "That is you! The one keeping this family story alive. Thank you for building this space with love.",
    color: "#FFF0EB",
    ringColor: "#FF7B54",
    badges: [],
    isMe: true,
  },
  {
    id: "7",
    name: "Ethan",
    relationship: "Brother",
    birthYear: "1998",
    birthDate: "December 12",
    image:
      "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=120&h=120&fit=crop&auto=format",
    bio: "Music producer and avid gamer. Swears he can eat a whole pizza by himself and has proven it multiple times.",
    color: "#FFF4DD",
    ringColor: "#FFAA33",
    badges: ["notes"],
  },
  {
    id: "8",
    name: "Cousin Mia",
    relationship: "Cousin",
    birthYear: "2000",
    birthDate: "August 25",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=120&h=120&fit=crop&auto=format",
    bio: "Dance student with enormous talent. Loves art galleries, bubble tea, and adopting every stray cat she meets.",
    color: "#FFF0F7",
    ringColor: "#F47BAA",
    badges: ["birthday"],
  },
];

export const upcomingBirthdays: UpcomingBirthday[] = [
  {
    memberId: "8",
    name: "Cousin Mia",
    date: "Aug 25",
    daysLeft: 4,
    image: familyMembers[7].image,
  },
  {
    memberId: "4",
    name: "Mom Sarah",
    date: "Nov 30",
    daysLeft: 101,
    image: familyMembers[3].image,
  },
  {
    memberId: "7",
    name: "Ethan",
    date: "Dec 12",
    daysLeft: 113,
    image: familyMembers[6].image,
  },
];

export const familyEvents: FamilyEvent[] = [
  {
    id: "e1",
    title: "Summer BBQ Bash 🌽",
    date: "Sat, Sep 14 · 3:00 PM",
    location: "Grandma's Backyard",
    emoji: "🏡",
    tasks: ["Bring potato salad", "Pick up balloons", "Print photo quiz"],
    color: "#FFF4DD",
    ringColor: "#FFAA33",
    rsvped: false,
  },
  {
    id: "e2",
    title: "Grandma Rose's 81st 🎂",
    date: "Sun, Jun 22 · 12:00 PM",
    location: "Rose Garden Restaurant",
    emoji: "🌹",
    tasks: ["Book the venue", "Order flowers", "Collect old photos"],
    color: "#FFF0F7",
    ringColor: "#F47BAA",
    rsvped: true,
  },
];

export const memories: Memory[] = [
  {
    id: "m1",
    title: "Christmas Morning 2019 🎄",
    description:
      "The whole family gathered around the tree. Ethan finally got the LEGO Millennium Falcon he'd been begging for!",
    date: "December 25, 2019",
    emoji: "🎄",
    person: "Lily",
    color: "#E8F9F0",
  },
  {
    id: "m2",
    title: "Dad's 50th Surprise Party 🎉",
    description:
      "We actually managed to surprise him. Mom cried. Dad cried. Everyone cried. Then we ate three cakes.",
    date: "September 8, 2018",
    emoji: "🎉",
    person: "Mom Sarah",
    color: "#E5F4FF",
  },
  {
    id: "m3",
    title: "Grandpa's Last Story ✨",
    description:
      "He told us how he met Grandma Rose at a county fair. She was selling homemade jam. He bought every jar.",
    date: "July 15, 2021",
    emoji: "✨",
    person: "Grandpa Henry",
    color: "#FFF4DD",
  },
];

export const photoAlbums: PhotoAlbum[] = [
  {
    id: "p1",
    url: "https://images.unsplash.com/photo-1565893089337-4680bbb1f34e?w=200&h=200&fit=crop&auto=format",
    albumName: "Summer 2023",
    count: 47,
  },
  {
    id: "p2",
    url: "https://images.unsplash.com/photo-1528569937393-ee892b976859?w=200&h=200&fit=crop&auto=format",
    albumName: "Old Memories",
    count: 120,
  },
  {
    id: "p3",
    url: "https://images.unsplash.com/photo-1453828423292-392a660a502f?w=200&h=200&fit=crop&auto=format",
    albumName: "Grandpa's Era",
    count: 38,
  },
  {
    id: "p4",
    url: "https://images.unsplash.com/photo-1764620425967-2ed62b496d9f?w=200&h=200&fit=crop&auto=format",
    albumName: "Winter Warmth",
    count: 22,
  },
];

export const voiceNotes: VoiceNote[] = [
  {
    id: "v1",
    title: "Grandma's apple pie recipe 🥧",
    duration: "2:34",
    date: "Jan 12, 2024",
    bars: [4, 8, 16, 12, 20, 8, 14, 6, 18, 12, 7, 15, 10, 20, 16, 9, 13, 5, 17, 11],
  },
  {
    id: "v2",
    title: "Dad's hiking trip story 🏔",
    duration: "4:07",
    date: "Mar 3, 2024",
    bars: [10, 14, 6, 18, 9, 20, 12, 5, 16, 8, 19, 7, 13, 11, 17, 4, 15, 9, 20, 12],
  },
  {
    id: "v3",
    title: "Grandpa's old job stories ✨",
    duration: "7:21",
    date: "Jul 15, 2021",
    bars: [6, 12, 19, 8, 15, 10, 20, 7, 14, 18, 5, 9, 16, 12, 20, 8, 11, 17, 6, 14],
  },
];

export const notes: Note[] = [
  {
    id: "n1",
    title: "Family BBQ checklist 📋",
    body: "Potato salad: DONE. Balloons: need to pick up. Remember Dad hates coriander. Invite the Hendersons.",
    date: "Aug 15, 2026",
    color: "#FFF4DD",
  },
  {
    id: "n2",
    title: "Grandma's sayings 💬",
    body: '"Life is short, eat the cake." "A house is not a home without flowers." "Never go to bed angry."',
    date: "Mar 20, 2024",
    color: "#FFF0F7",
  },
  {
    id: "n3",
    title: "Ethan's pizza record 🍕",
    body: "Witnessed on March 5th, 2024: Ethan ate a 16-inch pizza in 22 minutes. Genuinely impressive and terrifying.",
    date: "Mar 5, 2024",
    color: "#E8F9F0",
  },
];

export const getTimeline = (member: FamilyMember): TimelineEvent[] => {
  const by = Number(member.birthYear);
  const events: TimelineEvent[] = [
    { year: member.birthYear, event: `Born on ${member.birthDate}`, emoji: "👶" },
    { year: String(by + 5), event: "Started primary school", emoji: "🏫" },
    { year: String(by + 18), event: "Graduated high school", emoji: "🎓" },
  ];
  if (by + 22 <= 2026)
    events.push({ year: String(by + 22), event: "First job — big milestone!", emoji: "💼" });
  if (member.id === "1")
    events.push({ year: "1967", event: "Married Grandma Rose", emoji: "💍" });
  if (member.id === "2")
    events.push({ year: "1967", event: "Married Grandpa Henry", emoji: "💍" });
  if (member.id === "3")
    events.push({ year: "1993", event: "Married Sarah", emoji: "💍" });
  if (member.id === "4")
    events.push({ year: "1993", event: "Married Michael", emoji: "💍" });
  if (member.id === "1")
    events.push({ year: "2022", event: "Passed away peacefully at home", emoji: "🕊️" });
  events.push({ year: "2026", event: "Living their best life!", emoji: "🌟" });
  return events.sort((a, b) => Number(a.year) - Number(b.year));
};
