export interface CulturalEvent {
  id: string;
  title: string;
  isUnesco: boolean;
  dateOrSeason: string;
  shortSummary: string;
  description: string;
  significance: string[];
  bannerImage: string;
}

export interface TimelineStep {
  step: number;
  title: string;
  description: string;
}
