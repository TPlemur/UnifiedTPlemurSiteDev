import { ProjectHeader, ProjectTabs, TextWithMedia } from '../components/ProjectPage';
import Headshot from '../assets/mainPage/thomas_headshot_granite_rotated_cropped.webp';

function About() {
  const tabs = [
    {
      label: 'Skills',
      content: (
        <div className="project-prose">
          <h2>Rapid Prototyping</h2>
          <p>Using tools like Twine or crisp-game-lib to test ideas</p>
          <h2>Web Dev</h2>
          <p>Using HTML, CSS, and JavaScript</p>
          <h2>Game dev</h2>
          <p>Unity and web based development</p>
          <h2>3D modeling</h2>
          <p>Autodesk and Blender</p>
          <h2>Project management</h2>
          <p>Version control, GitHub, Trello boards</p>
        </div>
      ),
    },
    {
      label: 'Experience',
      content: (
        <div className="project-prose">
          <h2>2014-present</h2>
          <p>Volunteer work, mostly through boy scouts.</p>
          <h2>2017-2021</h2>
          <p>Zuchero Lab</p>
          <h2>2022-2022</h2>
          <p>Reader/Tutor at UCSC</p>
        </div>
      ),
    },
    {
      label: 'Education',
      content: (
        <div className="project-prose">
          <h2>2023</h2>
          <p>BS in Comp-Sci: Game Design from UCSC</p>
        </div>
      ),
    },
  ];

  return (
    <>
      <ProjectHeader
        title="About Me"
        tagline="I love making games, and have been doing it as a hobby long before I realized it was a viable career."
      />
      <TextWithMedia media={<ProjectTabs tabs={tabs} ariaLabel="About me" />}>
        <img className="about-headshot" src={Headshot} alt="Thomas Price" />
      </TextWithMedia>
    </>
  );
}

export default About;
