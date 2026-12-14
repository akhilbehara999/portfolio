export type ProjectImage = {
  src: string;
  caption: string;
  alt: string;
};

const image = (file: string, caption: string, alt: string): ProjectImage => ({
  src: `/project-images/${file}`,
  caption,
  alt,
});

export const projectImages: Record<string, ProjectImage[]> = {
  'eye-showcase': [
    image('eye-connections.webp', 'Connections · Demo data', 'Eye Showcase connections page with example member profiles and requests'),
    image('eye-messages.webp', 'Messaging · Demo data', 'Eye Showcase messaging page with an example conversation and attachments'),
  ],
  filegym: [
    image('filegym-convert.svg', 'Offline conversion · Illustration', 'FileGym workflow: choose a file, convert it on-device, and save the result'),
    image('filegym-images.svg', 'Image tools · Illustration', 'FileGym workflow: add images, resize or stitch, and export locally'),
  ],
  'break-the-game': [
    image('break-level.webp', 'Gameplay · Extended room', 'Black-and-white Break the Game level with platforms and touch controls'),
    image('break-controls.webp', 'Gameplay · Control settings', 'Break the Game controls menu with running and jump height settings'),
  ],
  'data-sanitizer': [
    image('data-review.svg', 'Dataset review · Illustration', 'DataSanitizer workflow: upload a spreadsheet, flag issues, and preview changes'),
    image('data-export.svg', 'Clean export · Illustration', 'DataSanitizer workflow: clean a dataset, review changes, and export a report'),
  ],
  'sound-circle': [
    image('sound-concept.webp', 'Playback screen · Design concept', 'Sound Circle design concept showing the now playing screen'),
    image('sound-flow.svg', 'Wi-Fi sharing · Illustration', 'Sound Circle workflow: the host plays audio and guests listen over Wi-Fi'),
  ],
  'team-55': [
    image('team-resume.svg', 'Resume workflow · Illustration', 'Team 55 workflow: choose a resume goal, get AI suggestions, and review the draft'),
    image('team-interview.svg', 'Interview practice · Illustration', 'Team 55 workflow: choose a topic, practice interview questions, and review feedback'),
  ],
};
