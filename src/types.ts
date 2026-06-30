export interface Programme {
  id: string;
  name: string;
  level: "undergraduate" | "postgraduate" | "professional";
  description: string;
  duration: string;
  school: string;
  careerPaths: string[];
}

export interface ResearchPillar {
  id: string;
  title: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  projects: { title: string; leader: string; year: string }[];
}

export interface NewsArticle {
  id: string;
  title: string;
  category: "SMU News" | "SMU Engage" | "SMU Blog";
  date: string;
  image: string;
  content: string;
  author: string;
}

export interface SMUEvent {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
}

export interface SocialPost {
  id: string;
  image: string;
  likes: number;
  commentsCount: number;
  comments: { user: string; text: string }[];
  caption: string;
  isVideo?: boolean;
}
