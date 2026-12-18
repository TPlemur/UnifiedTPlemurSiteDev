import Carousel from '../../components/Carousel';
import { ProjectHeader, ProjectTabs, TextWithMedia, Embed, ProjectLinks } from '../../components/ProjectPage';
import FerrousHawk from '../../assets/Portfolio/ferrous/FerrousHawk.mp4';
import MiroOne from '../../assets/Portfolio/ferrous/FerrousMiroOne.webp';
import MiroTwo from '../../assets/Portfolio/ferrous/FerrousMiroTwo.webp';
import MiroThree from '../../assets/Portfolio/ferrous/FerrousMiroThree.webp';
import MiroFour from '../../assets/Portfolio/ferrous/FerrousMiroFour.webp';
import ElementalProto from '../../assets/Portfolio/ferrous/ferrousComProto.webp';
import Media from '../../components/Media';

const links = [
  { kind: 'github' as const, href: 'https://github.com/jktemple/Jam-3-Collective-32' },
  { kind: 'itch' as const, href: 'https://jktemple.itch.io/ferrous-hawk' },
];

function Ferrous() {
  const miroItems = [
    { title: 'Miro board 1', subtitle: '', image: MiroOne },
    { title: 'Miro board 2', subtitle: '', image: MiroTwo },
    { title: 'Miro board 3', subtitle: '', image: MiroThree },
    { title: 'Miro board 4', subtitle: '', image: MiroFour },
  ];

  const tabs = [
    {
      label: 'Final Prototype',
      content: (
        <TextWithMedia media={<Media src={FerrousHawk} alt="Ferrous Hawk gameplay" />}>
          <div className="project-prose">
            <h2>The Result</h2>
            <p>The game we ended up with does a good job of demonstrating the mechanics of the initial design.</p>
            <h2>Focus</h2>
            <p>During this project I decided to explicitly focus on two things. First, communicating with the team to prevent integration issues, and second improving the utility of rapid prototypes.</p>
          </div>
          <ProjectLinks links={links} />
        </TextWithMedia>
      ),
    },
    {
      label: 'Project Management',
      content: (
        <Carousel items={miroItems} variant="stacked">
          <div className="project-prose">
            <h2>Miro</h2>
            <p>Miro was our primary organizational tool for this project.</p>
            <h2>Task Management</h2>
            <p>We used Miro to track tasks, assigning each person a set of tasks to do before the next meeting.</p>
            <h2>Structural Decision Making</h2>
            <p>Additionally we used the diagramming features to help us break the overall game into a set of modules, with agreed upon data being passed back and forth.</p>
            <h2>Combat Loop Decisions</h2>
            <p>Early in the project, we were having some communication issues, so we had everyone sit down and draw out what they thought the combat loop looked like,
              and then talked through them until we agreed upon the final system.</p>
            <h2>Graphical Inspirations</h2>
            <p>The last thing we used Miro for was as a space to share inspirations for creating the various visual effects.</p>
          </div>
          <ProjectLinks links={links} />
        </Carousel>
      ),
    },
    {
      label: 'Early Prototypes',
      content: (
        <TextWithMedia
          media={
            <>
              <h2>Rhythm Prototype</h2>
              <Embed src="https://tplemur.github.io/Jam3-PrototypeRythem/" title="Rhythm prototype (playable)" />
              <h2>Elemental Effects Prototype</h2>
              <img src={ElementalProto} alt="Elemental effects calculator prototype" />
            </>
          }
        >
          <div className="project-prose">
            <h2>Rhythm Prototype</h2>
            <p>This prototype was more to illustrate the idea of the rhythm system than to test anything about it. The final system has dynamic target placement that wasn't implemented here,
              but it got the entire team on the same page. I mocked up this prototype in about 15 minutes by borrowing code from my previous project, DVD.</p>
            <h2>Elemental Effects Prototype</h2>
            <p>This was a quick calculator I made to explore the various effects of the different wizard options. It uses modular drop down menus to allow rapid testing of a variety of interactions.</p>
          </div>
          <ProjectLinks links={links} />
        </TextWithMedia>
      ),
    },
  ];

  return (
    <>
      <ProjectHeader
        title="Ferrous Hawk"
        tagline="My focus was on creating communication prototypes and implementing the quick time event portion of the final game."
      />
      <ProjectTabs tabs={tabs} ariaLabel="Ferrous Hawk" />
    </>
  );
}

export default Ferrous;
