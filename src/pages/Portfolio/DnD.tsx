import { ProjectHeader, ProjectTabs, Embed, ProjectLinks } from '../../components/ProjectPage';
import Soulforged from '../../assets/Portfolio/dnd/HomebreweryStuff.pdf?url';
import PathOfWarp from '../../assets/Portfolio/dnd/Path of Warp.pdf?url';
import BloodWitch from '../../assets/Portfolio/dnd/Blood Witch.pdf?url';

function pdfTab(label: string, src: string) {
  return {
    label,
    content: (
      <>
        <Embed src={src} title={label} ratio="8.5 / 11" />
        <ProjectLinks links={[{ kind: 'download', href: src, label: `Open ${label} (PDF)` }]} />
      </>
    ),
  };
}

function DnD() {
  return (
    <>
      <ProjectHeader title="Dungeons & Dragons" tagline="Homebrew, improv, entertainment." />
      <section className="project-prose">
        <h2>Benefits</h2>
        <p>Being a DM is probably the best improv training a person can get. Creating homebrews is good practice for balancing new systems within a complex pre-existing game. (Not that all these are balanced.)</p>
      </section>
      <ProjectTabs
        ariaLabel="Homebrew"
        tabs={[
          pdfTab('Soulforged Auto-Tinker', Soulforged),
          pdfTab('Path of Warp', PathOfWarp),
          pdfTab('Blood Witch', BloodWitch),
        ]}
      />
    </>
  );
}

export default DnD;
