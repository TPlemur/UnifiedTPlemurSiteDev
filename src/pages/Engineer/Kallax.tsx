import Carousel from '../../components/Carousel';
import { ProjectHeader } from '../../components/ProjectPage';

// Every photo in assets/Engineer/Kallax, in filename (date) order. Drop new photos in that folder to add cards.
const photos = Object.entries(
  import.meta.glob<string>('../../assets/Engineer/Kallax/*.{jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url);

// TODO: replace placeholder text and captions.
function Kallax() {
  const items = photos.map((image, index) => ({
    title: `Kallax Inserts ${index + 1}`,
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    image,
  }));

  return (
    <>
      <ProjectHeader title="Kallax Inserts" tagline="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
      <Carousel items={items} variant="stacked">
        <div className="project-prose">
          <h2>Lorem ipsum</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <h2>Dolor sit amet</h2>
          <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
      </Carousel>
    </>
  );
}

export default Kallax;
