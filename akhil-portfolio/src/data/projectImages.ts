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
    image('filegym-home.webp', 'FileGym home · Flutter test run', 'FileGym home screen from the running app, showing its file tools'),
    image('filegym-workspace.webp', 'Workspace tools · Flutter test run', 'FileGym Workspace showing Compression Hub, Image Resizer, and Image to PDF'),
  ],
  'break-the-game': [
    image('break-level.webp', 'Gameplay · Extended room', 'Black-and-white Break the Game level with platforms and touch controls'),
    image('break-controls.webp', 'Gameplay · Control settings', 'Break the Game controls menu with running and jump height settings'),
  ],
  'data-sanitizer': [
    image("data-review.webp", "Dataset diagnosis · Sample data", "DataSanitizer showing a fictional dataset with health scores, a summary, and issues found"),
    image("data-export.webp", "Cleaning results · Sample data", "DataSanitizer showing before and after data quality scores after applying recommended fixes"),
  ],
  'sound-circle': [
    image('sound-concept.webp', 'Playback screen · Design concept', 'Sound Circle design concept showing the now playing screen'),
    image('sound-flow.svg', 'Wi-Fi sharing · Illustration', 'Sound Circle workflow: the host plays audio and guests listen over Wi-Fi'),
  ],
  'team-55': [
    image("team-resume.webp", "CareerFlow AI · Landing page", "Team 55 CareerFlow AI homepage with its career tools"),
    image("team-interview.webp", "Resume Intelligence · Analyzer form", "Team 55 CareerFlow AI resume analyzer form before running analysis"),
  ],
};
