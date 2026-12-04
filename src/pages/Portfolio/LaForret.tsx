import { ProjectHeader, TextWithMedia, Embed, ProjectLinks } from '../../components/ProjectPage';

function LaForret() {
  return (
    <>
      <ProjectHeader title="La Forret" tagline="A storytelling and prototyping exercise focused on overlaying narrative space and physical space." />
      <TextWithMedia media={<Embed src="https://tplemur.github.io/La-Forret/" title="La Forret (playable)" ratio="4 / 3" />}>
        <div className="project-prose">
          <h2>A Twine adventure</h2>
          <p>A text based adventure made with Twine. The game is based on a map layout with variables that are tracked across locations.</p>
        </div>
        <ProjectLinks links={[
          { kind: 'github', href: 'https://github.com/TPlemur/La-Forret' },
          { kind: 'itch', href: 'https://tplemur.itch.io/la-forret' },
        ]} />
      </TextWithMedia>
    </>
  );
}

export default LaForret;
