import Carousel from '../../components/Carousel';
import { ProjectHeader, ProjectLinks } from '../../components/ProjectPage';
import AxisLostGif from '../../assets/Portfolio/axisLost/axisLost.mp4';
import GreyBox from '../../assets/Portfolio/axisLost/axisGreyBox.webp';
import Twine from '../../assets/Portfolio/axisLost/axisTwine.webp';

function AxisLost() {
  const items = [
    {
      title: 'Final Prototype',
      subtitle: 'The finished game, with portals that seamlessly warp the space.',
      image: AxisLostGif,
    },
    {
      title: 'Grey Box',
      subtitle: 'The gray box level was used for testing pathing and portal placement.',
      image: GreyBox,
    },
    {
      title: 'Twine',
      subtitle: 'A storyboard prototype made in Twine to unify our vision of the game.',
      image: Twine,
    },
  ];

  return (
    <>
      <ProjectHeader title="Axis Lost" tagline="My job was (spoiler) implementing portals for the seamless warping of space." />
      <Carousel items={items} variant="stacked">
        <div className="project-prose">
          <h2>Final Prototype</h2>
          <p>My primary role was implementing the portals; however, I also consulted on other aspects. Because we knew that portals were both complicated and necessary, I started working on them immediately.</p>
          <h2>Grey Box</h2>
          <p>The gray box level was used for testing pathing and portal placement.</p>
          <h2>Twine</h2>
          <p>The team used Twine to create a storyboard prototype to unify our vision of the game.</p>
        </div>
        <ProjectLinks links={[
          { kind: 'github', href: 'https://github.com/TPlemur/170-Jam2' },
          { kind: 'itch', href: 'https://geminiduality.itch.io/axis-lost' },
        ]} />
      </Carousel>
    </>
  );
}

export default AxisLost;
