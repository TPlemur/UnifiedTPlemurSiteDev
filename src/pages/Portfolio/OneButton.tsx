import { ProjectHeader, ProjectTabs, TextWithMedia, Embed, ProjectLinks } from '../../components/ProjectPage';

function OneButton() {
  const tabs = [
    {
      label: 'Q.T.E.',
      content: (
        <TextWithMedia media={<Embed src="https://tplemur.github.io/QuickTimeEscapade/" title="Quick Time Escapade (playable)" />}>
          <div className="project-prose">
            <h2>Quick Time Escapade</h2>
            <p>My first attempt at a one button game, and an exploration of the storytelling potential of a single interaction. I was hoping the continuous time pressure of the game would increase the tension of the game, but the concept didn't work out in this case. I also mostly ignored the intended scope of the game engine, and created a game that probably should have been made in Twine instead.</p>
            <h2>Looking back</h2>
            <p>This game attempted to use only quick time events to add tension to a text based story, but the balance between time pressure and readability proved to be a knife's edge.
              While I still think the concept could be interesting, this prototype still needs a few iterations (preferably made in Twine instead of crisp-game-lib) to become a successful game.</p>
          </div>
          <ProjectLinks links={[
            { kind: 'github', href: 'https://github.com/TPlemur/QuickTimeEscapade' },
            { kind: 'itch', href: 'https://tplemur.itch.io/quick-time-escapade' },
          ]} />
        </TextWithMedia>
      ),
    },
    {
      label: 'Orbit',
      content: (
        <TextWithMedia media={<Embed src="https://tplemur.github.io/Orbit/" title="Orbit (playable)" />}>
          <div className="project-prose">
            <h2>Orbit</h2>
            <p>A loosely physics based game about collecting space junk. I made this game as an exploration of the engine, because QTE ignored most of the features of the engine. The game also helped satisfy an itch from my previous project Quasar Escape - I got to make a more physics accurate orbit simulation. The game is fairly difficult due to the unintuitive nature of orbital mechanics, and I think would be significantly improved by the addition of an orbit predicting line.</p>
            <h2>Controls</h2>
            <p>I like the use of physics based orbital mechanics, however it does make the controls somewhat unintuitive. Accelerating and decelerating affects the opposite side of the player's orbit.</p>
          </div>
          <ProjectLinks links={[
            { kind: 'github', href: 'https://github.com/TPlemur/Orbit' },
            { kind: 'itch', href: 'https://tplemur.itch.io/orbit' },
          ]} />
        </TextWithMedia>
      ),
    },
    {
      label: 'Blub',
      content: (
        <TextWithMedia media={<Embed src="https://tplemur.github.io/Blub/" title="Blub (playable)" />}>
          <div className="project-prose">
            <h2>Blub</h2>
            <p>My third game, made with a partner. The core mechanic of the game is relatively unoriginal, but I think our speed and spawning parameters are well tuned. I made the shark sprites and the background bubbles, and by the time I got back from class the game was mostly done.</p>
            <h2>Four hours</h2>
            <p>This was a quick game that a friend and I hammered out in about four hours using crisp-game-lib. While the game itself is fairly basic it was a good way to learn about the engine.</p>
          </div>
          <ProjectLinks links={[
            { kind: 'github', href: 'https://github.com/TPlemur/Blub' },
            { kind: 'itch', href: 'https://tplemur.itch.io/blub' },
          ]} />
        </TextWithMedia>
      ),
    },
    {
      label: 'DVD',
      content: (
        <TextWithMedia
          media={
            <>
              <h2>Tick build</h2>
              <Embed src="https://tplemur.github.io/DVD/" title="DVD tick build (playable)" />
              <h2>Time build</h2>
              <Embed src="https://tplemur.github.io/DVD-fixed/" title="DVD time build (playable)" />
            </>
          }
        >
          <div className="project-prose">
            <h2>DVD</h2>
            <p>A lesson in how not to make a rhythm game, by a group of about four of us. We started out with lots of confidence and no research, and created a game that refused to sync with the music, and had ridiculously generous scoring. In this first iteration of the game I was responsible for making the logo bounce correctly. After the project I went back and fixed our fundamental broken assumption: ticks are spaced correctly right? Both versions of the game can be played here.</p>
            <h2>An Education</h2>
            <p>Making this game taught me a lot about getting precisely timed events to work correctly.
              The goal of the game is to press either space or the mouse button when the DVD logo bounces off the walls, which should happen to the beat of the music.</p>
            <h2>Tick Build</h2>
            <p>This build makes one fatally flawed assumption: The tick rate is constant. Unfortunately, even if the tick rate were constant, we would still lose synchronization due to the bpm of the song not being divisible by the tick rate.</p>
          </div>
          <ProjectLinks links={[{ kind: 'github', href: 'https://github.com/TPlemur/DVD', label: 'Tick build GitHub' }]} />
          <div className="project-prose">
            <h2>Time Build</h2>
            <p>I was unsatisfied with the tick build that we made as a team, so I made this build as a personal project. While this version doesn't look any different,
              it keeps synchronization much better because it tracks unix time to place beats correctly instead of using ticks.
              Much of the core movement functionality of the game is still fully intact, other than the input for what the cues are, but I switched out the scoring system as well to prevent cheating.</p>
          </div>
          <ProjectLinks links={[
            { kind: 'github', href: 'https://github.com/TPlemur/DVD-fixed', label: 'Time build GitHub' },
            { kind: 'itch', href: 'https://tplemur.itch.io/DVD/' },
          ]} />
        </TextWithMedia>
      ),
    },
  ];

  return (
    <>
      <ProjectHeader title="One Button Games" tagline="A series of one button games, made with crisp-game-lib." />
      <ProjectTabs tabs={tabs} ariaLabel="One button games" />
    </>
  );
}

export default OneButton;
