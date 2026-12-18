import { ProjectHeader, TextWithMedia, ProjectLinks } from '../../components/ProjectPage';
import CurseProducts from '../../assets/Portfolio/CursMon/curseProds.webp';

function CurseMon() {
  return (
    <>
      <ProjectHeader title="Curse That Pokemon!" tagline="A rush job reskinning of an image generation ai." />
      <TextWithMedia media={<img src={CurseProducts} alt="Example images produced by Curse That Pokemon!" />}>
        <div className="project-prose">
          <h2>Out of scope</h2>
          <p>This class project got way out of scope. It only works on some browsers (Chrome included).
            I didn't have the time to properly figure out how the stylization AI worked, so I hacked it together by interfacing with a shell of html code in the background. But it worked!</p>
        </div>
        <ProjectLinks links={[
          { kind: 'github', href: 'https://github.com/TPlemur/CurseThatPokemon' },
          { kind: 'play', href: 'https://tplemur.github.io/CurseThatPokemon/' },
        ]} />
      </TextWithMedia>
    </>
  );
}

export default CurseMon;
