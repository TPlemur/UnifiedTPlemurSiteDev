import { ProjectHeader, TextWithMedia, Embed, ProjectLinks } from '../../components/ProjectPage';

function QuasarEscape() {
  return (
    <>
      <ProjectHeader title="Quasar Escape" tagline="Implemented compelling movement, and randomized planets." />
      <TextWithMedia media={<Embed src="https://tplemur.github.io/Quasar-Escape/" title="Quasar Escape (playable)" />}>
        <div className="project-prose">
          <h2>My Work</h2>
          <p>My primary role on this project was implementing the movement mechanics and the capture mechanic. The hardest part was figuring out which direction the player should be rotating after they have been captured.
            The system I settled upon assumes an orbit direction, and checks if the change in the x value of a simulated next step for both linear and orbital motion is in the same direction.</p>
          <h2>Planets</h2>
          <p>While I didn't draw the wonderful planets, I am quite happy with how we extended a few sprites to feel like an endless supply of planets.
            Each planet has a randomly selected sprite, tint, and rotation, making every planet feel new.</p>
        </div>
        <ProjectLinks links={[
          { kind: 'github', href: 'https://github.com/TPlemur/Quasar-Escape' },
          { kind: 'itch', href: 'https://dan-create.itch.io/quasar-escape' },
          { kind: 'download', href: '/QuasarEscape', label: 'Download the App' },
        ]} />
      </TextWithMedia>
    </>
  );
}

export default QuasarEscape;
