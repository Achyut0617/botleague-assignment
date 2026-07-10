/**
 * data/content.ts
 * -----------------------------------------------------------------------
 * WHY THIS FILE EXISTS:
 * Instead of hard-coding text and lists directly inside JSX (which makes
 * components long and mixes "content" with "layout"), we keep the actual
 * words/data here as typed arrays. Benefits for a beginner project:
 *   1. Components stay short and focused only on *how* things look.
 *   2. To change wording (e.g. rename a category) you edit ONE place.
 *   3. Since a real backend/CMS is out of scope for this assignment, this
 *      file acts as a stand-in "data source" -- swapping it for a real
 *      API call later would not require touching any component's JSX.
 * -----------------------------------------------------------------------
 */

import {
  Wrench,
  Building2,
  BarChart3,
  Users,
  ClipboardList,
  Lightbulb,
  Cpu,
  Coins,
  Medal,
  Gavel,
  Briefcase,
  Zap,
  Video,
  Camera,
  AtSign,
  Hash,
} from "lucide-react";
// NOTE: lucide-react's current version no longer ships trademarked brand
// logos (YouTube/Instagram/Facebook/X icons were removed upstream), so we
// use neutral generic icons instead and rely on the visible label text
// next to each one to say which platform it links to.

import type {
  NavLink,
  EventItem,
  JourneyStep,
  Pillar,
  Category,
  Discipline,
  Benefit,
  LeaderboardEntry,
  EcosystemRole,
  Sponsor,
  SocialLink,
} from "../types";

export const NAV_LINKS: NavLink[] = [
  { label: "Events", href: "#events" },
  { label: "Programs", href: "#categories" },
  { label: "Community", href: "#ecosystem" },
  { label: "Ranks", href: "#leaderboard" },
];

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: "mumbai-2025",
    title: "Event in Mumbai",
    status: "Upcoming",
    date: "11/11/25",
    location: "BKC",
    category: "Regional",
  },
  {
    id: "delhi-2025",
    title: "Event in Delhi",
    status: "Upcoming",
    date: "11/11/25",
    location: "BKC",
    category: "Regional",
  },
];

export const PAST_RESULTS: EventItem[] = [
  { id: "past-1", title: "Bengaluru Regionals" },
  { id: "past-2", title: "Bengaluru Regionals" },
  { id: "past-3", title: "Bengaluru Regionals" },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  { step: 1, title: "Build Your Team", icon: Wrench },
  { step: 2, title: "Compete Across India", icon: Building2 },
  { step: 3, title: "Earn National Ranking & Value", icon: BarChart3 },
  { step: 4, title: "Join The League", icon: Users },
];

export const PILLARS: Pillar[] = [
  {
    number: "1",
    title: "Structured Events",
    description: "From one-off events to a year-round competitive season.",
  },
  {
    number: "2",
    title: "Digital Identity",
    description: "Your professional robotics legacy, tracked and verified.",
  },
  {
    number: "3",
    title: "National Ranking",
    description: "Benchmark your skills against the best engineers in India.",
  },
  {
    number: "4",
    title: "Career Pathway",
    description: "Turning arena victories into real-world industry opportunities.",
  },
];

export const CATEGORIES: Category[] = [
  {
    id: "mini-makers",
    title: "Mini Makers",
    tagline: "Where Creativity Meets Logic.",
    icon: ClipboardList,
    accent: "text-brand-gold",
  },
  {
    id: "junior-innovators",
    title: "Junior Innovators",
    tagline: "Engineering & Strategy Fundamentals.",
    icon: Lightbulb,
    accent: "text-brand-gold",
  },
  {
    id: "young-engineers",
    title: "Young Engineers",
    tagline: "Advanced Wireless & Autonomous Control.",
    icon: Cpu,
    accent: "text-brand-gold",
  },
  {
    id: "robo-minds",
    title: "Robo Minds",
    tagline: "Elite Professional Sports & Robotics.",
    icon: Coins,
    accent: "text-brand-gold",
  },
];

export const DISCIPLINES: Discipline[] = [
  { id: "robo-race", title: "Robo Race", imageQuery: "robot,race" },
  { id: "line-follower", title: "Line Follower", imageQuery: "robot,line" },
  { id: "rc-racing", title: "RC Racing", imageQuery: "rc,car,racing" },
  {
    id: "fpv-drone",
    title: "FPV Drone Racing & Aeromodelling",
    imageQuery: "drone,flying",
  },
  { id: "robo-hockey", title: "Robo Hockey", imageQuery: "robot,sport" },
  { id: "robo-war", title: "Robo War", imageQuery: "robot,battle" },
];

export const BENEFITS: Benefit[] = [
  {
    icon: Medal,
    title: "National Recognition",
    description: "Benchmark your skills on India's official robotics leaderboard.",
  },
  {
    icon: Gavel,
    title: "Fair Judging",
    description: "Compete with confidence under standardized, expert-led evaluation.",
  },
  {
    icon: Briefcase,
    title: "Career Ops",
    description: "Bridge the gap between arena victories and top-tier tech placements.",
  },
  {
    icon: Zap,
    title: "High-Energy Eco",
    description: "Join a nationwide community of elite innovators and robotics athletes.",
  },
];

export const LEADERBOARD_ENTRIES: LeaderboardEntry[] = [
  { rank: 1, name: "Player Name", points: 22000 },
  { rank: 2, name: "Player Name", points: 20030 },
  { rank: 3, name: "Player Name", points: 19500 },
  { rank: 4, name: "Player Name", points: 15060 },
  { rank: 5, name: "Player Name", points: 13865 },
  { rank: 6, name: "Player Name", points: 10954 },
  { rank: 7, name: "Player Name", points: 9057 },
];

export const ECOSYSTEM_ROLES: EcosystemRole[] = [
  { id: "judge", title: "Become In Judge" },
  { id: "volunteer", title: "Volunteer" },
  { id: "community", title: "Community Member" },
];

export const SPONSORS: Sponsor[] = [
  { id: "nit-delhi", name: "NIT Delhi" },
  { id: "indian-bit", name: "Indian Bit" },
  { id: "nit-silchar", name: "NIT Silchar" },
  { id: "robo-company-1", name: "Robo Company" },
  { id: "iit-bombay", name: "IIT Bombay" },
  { id: "robo-company-2", name: "Robo Company" },
];

export const QUICK_LINKS = {
  column1: ["The Arena", "Episodes", "National Rankings", "Programs", "Rulebooks"],
  column2: ["Join the Team", "Sponsorships", "Help Center", "Contact Us", "Legal"],
};

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "youtube", label: "YouTube", icon: Video, href: "#" },
  { id: "instagram", label: "Instagram", icon: Camera, href: "#" },
  { id: "facebook", label: "Facebook", icon: AtSign, href: "#" },
  { id: "twitter", label: "Twitter", icon: Hash, href: "#" },
];
