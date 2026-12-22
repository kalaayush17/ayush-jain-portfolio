export type Project = {
  title: string;
  description: string;
  category: string;
  technologies: string[];
  imageUrl?: string;
  whatIBuilt?: string;
  liveUrl?: string;
  sourceUrl?: string;
  accent: 'purple' | 'blue' | 'pink';
};

// Add, edit, or remove project entries here. Cards are generated from this list.
// Optional imageUrl and whatIBuilt fields add a screenshot and a short build story.
export const projects: Project[] = [];
