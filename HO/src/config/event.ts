export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

export interface TrackDistrict {
  readonly id: string;
  readonly districtCode: string;
  readonly name: string;
  readonly description: string;
  readonly exampleProblem: string;
  readonly accent: "pink" | "cyan" | "purple" | "orange";
}

export interface ScheduleItem {
  readonly id: string;
  readonly day: string;
  readonly time: string;
  readonly title: string;
  readonly description: string;
}

export interface PersonProfile {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly company: string;
  readonly photo: string;
}

export interface StuntItem {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly description: string;
  readonly reward: string;
}

export interface PrizeTier {
  readonly id: string;
  readonly place: string;
  readonly amount: string;
  readonly extras: string;
}

export interface SponsorItem {
  readonly id: string;
  readonly name: string;
  readonly logo: string;
  readonly tier: "Title" | "Gold" | "Silver" | "Community";
  readonly url: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface EventConfig {
  readonly name: string;
  readonly tagline: string;
  readonly fictionalCity: string;
  readonly dates: string;
  readonly eventStartIso: string;
  readonly duration: string;
  readonly mode: string;
  readonly venue: string;
  readonly teamSize: string;
  readonly registrationUrl: string;
  readonly registrationDeadline: string;
  readonly totalPrizePool: string;
  readonly contactEmail: string;
  readonly organizers: string;
  readonly legalDisclaimer: string;
  readonly socials: readonly SocialLink[];
  readonly about: {
    readonly summary: string;
    readonly eligibility: string;
    readonly rules: readonly string[];
  };
  readonly tracks: readonly TrackDistrict[];
  readonly schedule: readonly ScheduleItem[];
  readonly mentors: readonly PersonProfile[];
  readonly stunts: readonly StuntItem[];
  readonly submission: {
    readonly guidelines: readonly string[];
    readonly judgingCriteria: readonly string[];
  };
  readonly prizes: readonly PrizeTier[];
  readonly specialPrizes: readonly string[];
  readonly judges: readonly PersonProfile[];
  readonly sponsors: readonly SponsorItem[];
  readonly faq: readonly FaqItem[];
}

export const EVENT_CONFIG: EventConfig = {
  name: "HackOverflow 5.0",
  tagline: "[TAGLINE]",
  fictionalCity: "[CITY NAME]",
  dates: "21 to 23 March",
  eventStartIso: "[EVENT START ISO DATETIME with timezone]",
  duration: "36h",
  mode: "Offline",
  venue: "navi mumbai",
  teamSize: "3-4",
  registrationUrl: "[URL]",
  registrationDeadline: "31 january",
  totalPrizePool: "200000",
  contactEmail: "[EMAIL]",
  organizers: "Team",
  legalDisclaimer:
    "This event is independent and is not affiliated with or endorsed by any video game publisher.",
  socials: [
    { label: "Instagram", href: "[INSTAGRAM URL]" },
    { label: "LinkedIn", href: "[LINKEDIN URL]" },
    { label: "Discord", href: "[DISCORD URL]" },
    { label: "X", href: "[X URL]" },
  ],
  about: {
    summary:
      "A 36-hour offline hackathon in navi mumbai inspired by open-world crime games — form your crew, pick a district, and ship your build before the clock runs out.",
    eligibility: "[ELIGIBILITY DETAILS]",
    rules: [
      "[RULE 1]",
      "[RULE 2]",
      "[RULE 3]",
    ],
  },
  tracks: [
    {
      id: "track-1",
      districtCode: "DISTRICT 01",
      name: "[TRACK 1 NAME]",
      description: "[TRACK 1 ONE-LINE DESCRIPTION]",
      exampleProblem: "[TRACK 1 EXAMPLE PROBLEM]",
      accent: "pink",
    },
    {
      id: "track-2",
      districtCode: "DISTRICT 02",
      name: "[TRACK 2 NAME]",
      description: "[TRACK 2 ONE-LINE DESCRIPTION]",
      exampleProblem: "[TRACK 2 EXAMPLE PROBLEM]",
      accent: "cyan",
    },
    {
      id: "track-3",
      districtCode: "DISTRICT 03",
      name: "[TRACK 3 NAME]",
      description: "[TRACK 3 ONE-LINE DESCRIPTION]",
      exampleProblem: "[TRACK 3 EXAMPLE PROBLEM]",
      accent: "purple",
    },
  ],
  schedule: [
    {
      id: "sched-1",
      day: "Day 1",
      time: "[HH:MM]",
      title: "[Day 1 HH:MM: Opening ceremony]",
      description: "[OPENING CEREMONY DETAILS]",
    },
    {
      id: "sched-2",
      day: "Day 1",
      time: "[HH:MM]",
      title: "[HH:MM: Hacking starts]",
      description: "[HACKING START DETAILS]",
    },
    {
      id: "sched-3",
      day: "Day N",
      time: "[HH:MM]",
      title: "[Day N HH:MM: Closing / results]",
      description: "[CLOSING / RESULTS DETAILS]",
    },
  ],
  mentors: [
    {
      id: "mentor-1",
      name: "[MENTOR NAME]",
      title: "[TITLE]",
      company: "[COMPANY]",
      photo: "[PHOTO]",
    },
  ],
  stunts: [
    {
      id: "stunt-1",
      name: "[STUNT 1 NAME]",
      category: "High-Risk Bonus Challenge",
      description: "[STUNT 1 DESCRIPTION]",
      reward: "[REWARD]",
    },
    {
      id: "stunt-2",
      name: "[STUNT 2 NAME]",
      category: "Timed Sprint Round",
      description: "[STUNT 2 DESCRIPTION]",
      reward: "[REWARD]",
    },
    {
      id: "stunt-3",
      name: "[STUNT 3 NAME]",
      category: "Escalating Challenge",
      description: "[STUNT 3 DESCRIPTION]",
      reward: "[REWARD]",
    },
    {
      id: "stunt-4",
      name: "[STUNT 4 NAME]",
      category: "Best Deployment / Demo",
      description: "[STUNT 4 DESCRIPTION]",
      reward: "[REWARD]",
    },
  ],
  submission: {
    guidelines: [
      "[SUBMISSION GUIDELINE 1]",
      "[SUBMISSION GUIDELINE 2]",
      "[SUBMISSION GUIDELINE 3]",
    ],
    judgingCriteria: [
      "[JUDGING CRITERION 1]",
      "[JUDGING CRITERION 2]",
      "[JUDGING CRITERION 3]",
    ],
  },
  prizes: [
    {
      id: "prize-1",
      place: "1st Place",
      amount: "[1st: AMOUNT]",
      extras: "[1st: EXTRAS]",
    },
    {
      id: "prize-2",
      place: "2nd Place",
      amount: "[2nd: AMOUNT]",
      extras: "[2nd: EXTRAS]",
    },
    {
      id: "prize-3",
      place: "3rd Place",
      amount: "[3rd: AMOUNT]",
      extras: "[3rd: EXTRAS]",
    },
  ],
  specialPrizes: ["[Special category prizes]"],
  judges: [
    {
      id: "judge-1",
      name: "[JUDGE NAME]",
      title: "[TITLE]",
      company: "[COMPANY]",
      photo: "[PHOTO]",
    },
  ],
  sponsors: [
    {
      id: "sponsor-1",
      name: "[SPONSOR NAME]",
      logo: "[LOGO FILE]",
      tier: "Title",
      url: "[SPONSOR URL]",
    },
  ],
  faq: [
    {
      id: "faq-1",
      question: "[FAQ QUESTION 1]",
      answer: "[FAQ ANSWER 1]",
    },
    {
      id: "faq-2",
      question: "[FAQ QUESTION 2]",
      answer: "[FAQ ANSWER 2]",
    },
  ],
};
