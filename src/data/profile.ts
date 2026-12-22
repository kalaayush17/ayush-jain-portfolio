export const profile = {
  name: 'Ayush Jain',
  initials: 'AJ',
  location: 'Pune, Maharashtra',
  headline: 'Full Stack MERN Developer',
  role: 'Software Facilitator',
  university: 'Parul University',
  degree: 'Computer Science & Engineering — AI and Data Science',
  tagline:
    'Everyone has a need they want fulfilled. Don’t wait for others to do that for you.',
  about:
    'I’m a CSE student exploring the space where thoughtful software meets real-world needs. I build across the stack, learn by making, and enjoy helping others find their way through technology.',
  interests: [
    { title: 'Vibe coding', description: 'Turning ideas into experiments and playful projects.', icon: 'code' },
    { title: 'Skating', description: 'All kinds of skating, especially skateboarding and roller skating.', icon: 'skating' },
    { title: 'Story-mode gaming', description: 'Getting immersed in games with stories to follow.', icon: 'gaming' },
    { title: 'Game modding', description: 'Building mods and customizing games.', icon: 'modding' },
    { title: 'Cooking', description: 'Making time to cook and enjoy good food.', icon: 'cooking' },
    { title: 'Music', description: 'Keeping music in the mix, whatever I’m up to.', icon: 'music' },
  ],
  currentlyInto: [
    { label: 'MAKING', title: 'Vibe coding + game mods', description: 'Experimenting with ideas and customizing games.', icon: 'code' },
    { label: 'ON THE MOVE', title: 'Skateboarding + roller skating', description: 'Getting out for the kinds of skating I enjoy.', icon: 'skating' },
    { label: 'WINDING DOWN', title: 'Story games, cooking + music', description: 'A mix of immersive games, time in the kitchen, and music.', icon: 'music' },
  ],
  email: '',
  links: {
    github: '',
    linkedin: '',
    instagram: '',
    resume: '',
  },
} as const;

export const skillGroups = [
  {
    label: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'],
  },
  {
    label: 'Backend & data',
    skills: ['Node.js', 'Express.js', 'MongoDB'],
  },
  {
    label: 'Exploring',
    skills: ['AI integration', 'System design', 'Full-stack development'],
  },
] as const;
