export interface SupportingGenre {
  readonly genre: string;
  readonly market: string;
}

export interface PerfectSetting {
  readonly name: string;
  readonly value: number;
  readonly old: string;
}

export interface PrioritySetting {
  readonly name: string;
  readonly value: number;
}

export interface GenreData {
  readonly id: string;
  readonly name: string;
  readonly starter: boolean;
  readonly releaseDate: string;
  readonly targetMarket: string;
  readonly supportingGenres: readonly SupportingGenre[];
  readonly perfectTopics: readonly string[];
  readonly perfectSettings: readonly PerfectSetting[];
  readonly priorities: readonly PrioritySetting[];
}
