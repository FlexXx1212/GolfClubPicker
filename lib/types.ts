// Core domain types for GolfClubPicker

export type ClubCategory = 'driver' | 'wood' | 'hybrid' | 'iron' | 'wedge';
export type Hazard = 'none' | 'front' | 'back';
export type Lie = 'good' | 'normal' | 'bad';

export interface Club {
  id: string;
  name: string;          // e.g. "7 Iron", "52° GW", "Driver"
  category: ClubCategory;
  carry: number;         // carry distance in meters
  total?: number;        // custom total distance (carry + rollout); auto-calculated if not set
}

export interface Bag {
  clubs: Club[];
}

export interface ShotConditions {
  distance: number;   // target distance in meters
  hazard: Hazard;
  lie: Lie;
}

export interface DistanceRange {
  club: Club;
  minDist: number;
  maxDist: number;
  effectiveTotal: number; // carry + minimal rollout
}

export interface Recommendation {
  primary: Club;
  alternative: Club | null;
  adjustedTarget: number;
  explanation: string[];
}

// ─── Shot Tracking ──────────────────────────────────────────────────────────

export interface ShotMeasurements {
  carry: number;
  total: number;
  clubSpeedKmh?: number;
  ballSpeedKmh?: number;
}

export interface TrackedShot extends ShotMeasurements {
  id: string;
  timestamp: number;
}

export interface TrackingSession {
  date: string;           // "YYYY-MM-DD" — one session per day
  clubId: string;
  shots: TrackedShot[];
}
