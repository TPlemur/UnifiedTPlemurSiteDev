import Carousel from '../../components/Carousel';
import { ProjectHeader } from '../../components/ProjectPage';
import FrcClimb from '../../assets/Engineer/Robotics/frcClimb.webp';
import FrcGear from '../../assets/Engineer/Robotics/frcGear.webp';
import FrcTrain from '../../assets/Engineer/Robotics/frcTrain.webp';

function Robotics() {
  const items = [
    {
      title: 'The Climber',
      subtitle: 'A velcro covered roller, made more reliable with a slip knot in the strap.',
      image: FrcClimb,
    },
    {
      title: 'The Gear Box',
      subtitle: 'A modular prototype found the exact angle limits for easily capturing gears.',
      image: FrcGear,
    },
    {
      title: 'Rookie Training',
      subtitle: 'Passing knowledge down to the next generation of teammates.',
      image: FrcTrain,
    },
  ];

  return (
    <>
      <ProjectHeader title="FIRST Robotics" tagline="Designed and fabricated mechanisms for specific tasks." />
      <Carousel items={items} variant="stacked">
        <div className="project-prose">
          <h2>Team</h2>
          <p>I was part of team 192 (Gunn Robotics Team aka GRT).</p>
          <h2>Student Run</h2>
          <p>We pride ourselves on being a student run organization. All design and fabrication for the robot is done in-house by students. While the team does have mentors, they are there for liability and advice only.</p>
          <h2>Awards</h2>
          <p>The team won the 2017 Northern Arizona Regional.</p>
          <h2>My Work</h2>
          <p>For the 2017 robot I primarily worked on two systems:</p>
          <h2>The Climber</h2>
          <p>While many teams had the idea of a velcro covered roller, we had one innovation that made ours significantly more reliable.
            I suggested tying a slip knot in the strap so that the spool had a few winds before the weight of the robot was on it. We also spread this knowledge to a number of other teams to improve their reliability as well.</p>
          <h2>The Gear Box</h2>
          <p>This is one of the most effective uses of a prototype I've ever been involved in. I created a modular prototype that allowed us to find the exact limits of the angle at which the box mechanism could rest while still easily capturing the gears.</p>
          <h2>Rookie Training</h2>
          <p>Being a student run organization, knowledge needs to be passed down between students. We spend most of the non competition season training the next generation of teammates.</p>
        </div>
      </Carousel>
    </>
  );
}

export default Robotics;
