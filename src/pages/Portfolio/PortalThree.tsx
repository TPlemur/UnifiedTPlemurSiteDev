import { ProjectHeader, TextWithMedia, Embed } from '../../components/ProjectPage';

function PortalThree() {
  return (
    <>
      <ProjectHeader
        title="Portal 3: The Board Game"
        tagline="Used graph theory to create game spaces based on specific movement."
      />
      <TextWithMedia media={<Embed src="https://www.youtube.com/embed/d1KzvNgpla0" title="Portal 3: The Board Game" />}>
        <div className="project-prose">
          <h2>The Story</h2>
          <p>This game is a project with gameplay inspired by Ricochet Robots and adapted to suit the idea of navigation with portals.
            Due to not owning any of the IP involved, this game is a one-off.</p>
          <h2>Design</h2>
          <p>It was an interesting experiment in how to balance the intuition of movement with stylization from a source IP. The iteration I settled on has 10 targets,
            with no more than 15 moves required to get to them from any space on the board.
            In the process I used some interesting graph theory tools to assist in the design of the board,
            allowing more complex boards to be created with relative ease.</p>
        </div>
      </TextWithMedia>
    </>
  );
}

export default PortalThree;
