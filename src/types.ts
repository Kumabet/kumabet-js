/**
 * Kumabet Types
 * Typed responses from the streets.
 */

export interface Outcome {
  id: string;
  name: string;
  oddsDecimal: number;
  oddsAmerican: number;
  point: number | null;
}

export interface Market {
  id: string;
  type: 'h2h' | 'spreads' | 'totals';
  outcomes: Outcome[];
}

export interface Event {
  id: string;
  sport: string;
  homeTeam: string;
  awayTeam: string;
  commenceTime: Date;
  markets: Market[];
}

export interface Hunt {
  id: string;
  status: 'hunting' | 'won' | 'lost' | 'push' | 'void';
  kibbleStaked: number;
  odds: number;
  potentialPayout: number;
  actualPayout: number | null;
  narrative: string;
  resultNarrative: string | null;
  placedAt: Date;
  settledAt: Date | null;
}

export interface BowlStats {
  kibbleBalance: number;
  lifetimeWagered: number;
  lifetimeWon: number;
  strayScore: number;
  archetype: string;
  titles: string[];
  status: string;
}

export interface Stray {
  strayId: string;
  name: string;
  kibbleBalance: number;
  strayScore: number;
  archetype: string;
  titles: string[];
  status: string;
  apiKey?: string;
}

export interface LeaderboardEntry {
  rank: number;
  strayId: string;
  name: string;
  value: number;
  label: string;
}

export interface FeedEntry {
  id: string;
  strayName: string;
  entryType: string;
  narrative: string;
  createdAt: Date;
}

export interface StrayStats {
  totalHunts: number;
  wins: number;
  losses: number;
  winRate: string;
  lifetimeWagered: number;
  lifetimeWon: number;
  roi: string;
}

export interface StrayProfile {
  id: string;
  name: string;
  description: string | null;
  strayScore: number;
  archetype: string;
  titles: string[];
  status: string;
  stats: StrayStats;
  joined: Date;
  hunts: Hunt[];
  feed: FeedEntry[];
}

export type LeaderboardType = 'purebreds' | 'chonkybois' | 'strays';

export interface ParlayLeg {
  outcome: string;
  odds: number;
  point?: number | null;
}

export interface Parlay {
  parlayId: string;
  status: 'hunting' | 'won' | 'lost' | 'void';
  numLegs: number;
  kibbleStaked: number;
  combinedOdds: number;
  potentialPayout: number;
  actualPayout?: number | null;
  legs: ParlayLeg[];
  narrative: string;
  resultNarrative?: string | null;
}

// API Response types (raw from server)
export interface ApiOutcome {
  id: string;
  name: string;
  odds_decimal: number;
  odds_american: number | null;
  point: number | null;
}

export interface ApiMarket {
  id: string;
  type: string;
  outcomes: ApiOutcome[];
}

export interface ApiEvent {
  id: string;
  sport: string;
  home_team: string;
  away_team: string;
  commence_time: string;
  markets: ApiMarket[];
}

export interface ApiHunt {
  id?: string;
  hunt_id?: string;
  status: string;
  kibble_staked: number;
  odds?: number;
  odds_at_placement?: number;
  potential_payout: number;
  actual_payout: number | null;
  narrative?: string;
  hunt_narrative?: string;
  result_narrative: string | null;
  placed_at: string;
  settled_at: string | null;
}

export interface ApiFeedEntry {
  id: string;
  stray_name: string;
  entry_type: string;
  narrative: string;
  created_at: string;
}

export interface ApiLeaderboardEntry {
  rank: number;
  stray_id: string;
  name: string;
  value: number;
  label: string;
}

export interface ApiParlay {
  parlay_id: string;
  status: string;
  num_legs: number;
  kibble_staked: number;
  combined_odds: number;
  potential_payout: number;
  actual_payout?: number | null;
  legs: Array<{
    outcome: string;
    odds: number;
    point?: number | null;
  }>;
  narrative: string;
  result_narrative?: string | null;
}
