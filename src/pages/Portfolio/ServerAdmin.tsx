import { ProjectHeader, TextWithMedia } from '../../components/ProjectPage';
import LemurLogo from '../../assets/PonderousLogo.webp';

// TODO: replace placeholder text and image.
function ServerAdmin() {
  return (
    <>
      <ProjectHeader
        title="Server Admin"
        tagline="Adventures with a raspberry pi"
      />
      <TextWithMedia media={<img src={LemurLogo} alt="" />}>
        <div className="project-prose">
          <h2>The Pi</h2>
          <p>This started as an excuse to learn more about servers and ssh. 
            I found an old raspberry pi 3 and quickly had it running docker, with containers for 
            portainer, hoodik, Pi-hole, Caddy, and a Cloudflare Tunnel. This was the end of the smooth sailing. </p>
          <h2>The Problem</h2>
          <p>Pi-hole was the first warning I had that this wouldn't be as easy as the tutorial claimed. 
            After much research I discovered that my ISP provided router does not support changing the default DNS server. 
            With more research and log examination I also came to the conclusion that Caddy as also both not hooked up to anything,
             and was redundant with the cloudflare tunnel. I ended up simply removing both. My next issue arose from storage. 
             I had hooked up an SSD to the pi, however after running stably for a few days the drive go corrupted. 
             After much worry I managed to recover the data, but SMART scans of the drive found no issues. 
             I ultimately concluded that the issue was the PI. The model I had was known to have issues supplying power for peripheral devices 
             (an issue that would haunt me later). I ended up switching most of the services to an old laptop.</p>
          <h2>The Second wave of issues</h2>
          <p>while the laptop solved my storage issues, 
            The base system is not designed to run a server automatically with minimal downtime and babysitting. 
            I got around almost all of the issues with a fresh install of server Ubuntu, 
            but the aggressively locked down BIOS prevented me from setting it up to startup whenever it has power. 
            I also discovered that the PI, which was still running the 3d printer server, would put the printer to sleep in the middle of a print. 
            After that discovery I abandoned the Pi entirely. </p>
          <h2>The State of Affairs</h2>
          <p>Turbosnail (so named because it's faster than a PI, but still a very old laptop) is now happily running, and is robust to most disruptions. 
            It will automatically continue to work through network changes, short power failures, and crashes. (other issues will be handled as they arise)
            I have five external web apps (printer sever is local net only), and three administrative apps running on it. 
            This project continues to server as a genuine utility (I use at least one of the apps every day), and it always seems to have some new lesson to teach me.
          </p>
        </div>
      </TextWithMedia>
    </>
  );
}

export default ServerAdmin;
