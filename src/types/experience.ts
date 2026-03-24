export type ExperienceKind = "Live Set" | "Installation" | "Workshop" | "Night Bite";

export type Experience = {
  id: string;
  slug: string;
  title: string;
  kind: ExperienceKind;
  tagline: string;
  zone: string;
  start: string;
  duration: number;
  energy: number;
  crowd: number;
  surprise: number;
  description: string;
  idealFor: string;
  tags: string[];
  highlights: string[];
  takeaways: string[];
  accent: {
    from: string;
    to: string;
    glow: string;
  };
};
