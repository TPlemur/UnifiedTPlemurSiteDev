import { ProjectHeader, TextWithMedia, Embed } from '../../components/ProjectPage';

function ToyBox() {
  return (
    <>
      <ProjectHeader
        title="Unity Toy Boxes"
        tagline="A combo of various Unity experiments that don't qualify as full games."
      />
      <TextWithMedia
        media={
          <>
            <Embed src="https://www.youtube.com/embed/dUQWevaT4pA" title="Space Game Demo" />
            <Embed src="https://www.youtube.com/embed/_E7JMuueQ1Q" title="Unity Toy Box" />
          </>
        }
      >
        <div className="project-prose">
          <h2>Space Game</h2>
          <p>This was an attempt at making a physics based magnetic boots like system, built around satisfying jump and stick movement.</p>
          <h2>Random Stuff</h2>
          <p>This was an exploration of shaders, movement, AI, and other fundamentals of Unity - tests for any Unity system that caught my eye.</p>
        </div>
      </TextWithMedia>
    </>
  );
}

export default ToyBox;
