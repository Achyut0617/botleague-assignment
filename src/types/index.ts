/**
 * types/index.ts
 * -----------------------------------------------------------------------
 * WHY THIS FILE EXISTS:
 * In a JavaScript project you'd just pass around plain objects and hope
 * every component uses the right fields. In TypeScript we describe the
 * *shape* of that data once, here, and then every component that uses it
 * gets autocomplete + compile-time errors if a field is missing or the
 * wrong type. This is one of the biggest beginner-friendly wins of using
 * TypeScript: mistakes get caught while you're typing, not in the browser.
 * -----------------------------------------------------------------------
 */

import type { LucideIcon } from "lucide-react";

/** A single navigation link in the header (e.g. "Events", "Programs"). */
export interface NavLink {
  label: string;
  href: string;
}

/** An event card shown in the "Competitions & Events" section. */
export interface EventItem {
  id: string;
  title: string;
  status?: "Ongoing" | "Upcoming" | "Completed";
  date?: string;
  location?: string;
  category?: string;
}

/** One step in the "Your Path To The League" journey timeline. */
export interface JourneyStep {
  step: number;
  title: string;
  icon: LucideIcon;
}

/** One of the four "What Is BotLeague?" pillars. */
export interface Pillar {
  number: string;
  title: string;
  description: string;
}

/** A competitor category card, e.g. "Mini Makers". */
export interface Category {
  id: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  accent: string;
}

/** A competition discipline, e.g. "Robo Race", shown with a photo. */
export interface Discipline {
  id: string;
  title: string;
  imageQuery: string;
}

/** One benefit shown in "Why Register? The League Advantage". */
export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

/** A single row on the leaderboard preview widget. */
export interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
}

/** The three "Join The Ecosystem" sign-up paths (Judge, Volunteer, etc). */
export interface EcosystemRole {
  id: string;
  title: string;
}

/** Shape of the sign-up form's fields (shared by all three role forms). */
export interface EcosystemFormData {
  name: string;
  location: string;
  enroll: string;
}

/** A sponsor / partner logo entry in the footer & sponsors strip. */
export interface Sponsor {
  id: string;
  name: string;
}

/** A social media link in the footer. */
export interface SocialLink {
  id: string;
  label: string;
  icon: LucideIcon;
  href: string;
}
