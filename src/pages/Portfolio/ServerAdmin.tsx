import { ProjectHeader, TextWithMedia } from '../../components/ProjectPage';
import LemurLogo from '../../assets/PonderousLogo.png';

// TODO: replace placeholder text and image.
function ServerAdmin() {
  return (
    <>
      <ProjectHeader
        title="Server Admin"
        tagline="Creating a raspberry pi based server for all my data serving and 3d printing needs."
      />
      <TextWithMedia media={<img src={LemurLogo} alt="" />}>
        <div className="project-prose">
          <h2>Lorem ipsum</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <h2>Dolor sit amet</h2>
          <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
      </TextWithMedia>
    </>
  );
}

export default ServerAdmin;
