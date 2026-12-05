import Carousel from '../../components/Carousel';
import { ProjectHeader } from '../../components/ProjectPage';
import Box1ClosedInShelf from '../../assets/Engineer/Kallax/Box1ClosedInShelf.jpg';
import Box1OpenFull from '../../assets/Engineer/Kallax/Box1OpenFull.jpg';
import BareShelfFull from '../../assets/Engineer/Kallax/BareShelfFull.jpg';
import ClosedBox from '../../assets/Engineer/Kallax/ClosedBox.jpg';
import OpenBoxEmpty from '../../assets/Engineer/Kallax/OpenBoxEmpty.jpg';
import BareShelfFull2 from '../../assets/Engineer/Kallax/bareShelfFull2.jpg';
import BareShelf from '../../assets/Engineer/Kallax/BareShelf.jpg';
import Box2OpenInShelf from '../../assets/Engineer/Kallax/Box2OpenInShelf.jpg';
import Box2OpenFull from '../../assets/Engineer/Kallax/Box2OpenFull.jpg';
import Box2OpenHandleOpen from '../../assets/Engineer/Kallax/Box2OpenHandleOpen.jpg';
import Box2OutClosed from '../../assets/Engineer/Kallax/Box2OutClosed.jpg';
import Box2ClosedInShelf from '../../assets/Engineer/Kallax/Box2ClosedInShelf.jpg';

// TODO: replace placeholder text and captions.
function Kallax() {
  const items = [
    {
      title: 'Kallax Inserts 1',
      subtitle: 'When closed the box sits flush with the shelf, like any other drawer.',
      image: Box1ClosedInShelf,
    },
    {
      title: 'Kallax Inserts 2',
      subtitle: 'This is what I use the first box for, keeping all my skincare in easy reach.',
      image: Box1OpenFull,
    },
    {
      title: 'Kallax Inserts 3',
      subtitle: 'Before the box, I had deep shelves that were hard to reach all the way into. I though to myself How can I make this better?',
      image: BareShelfFull,
    },
    {
      title: 'Kallax Inserts 4',
      subtitle: 'The full box, outside of the shelf. It\'s more or less just a cube the maximum dimensions of the shelf, but with wheels and a handle.',
      image: ClosedBox,
    },
    {
      title: 'Kallax Inserts 5',
      subtitle: 'Fully open, as you can see the back portion stays in the shelf and brings the contents forward. The two side portions fold out for easy access.',
      image: OpenBoxEmpty,
    },
    {
      title: 'Kallax Inserts 7',
      subtitle: 'Empty shelf, waiting for a box to fill it.',
      image: BareShelf,
    },
    {
      title: 'Kallax Inserts 8',
      subtitle: 'For the second box, I mitered the corners and added trim to hide the plywood edges. I also added a handle to make it easier to pull out.',
      image: Box2OpenInShelf,
    },
    {
      title: 'Kallax Inserts 9',
      subtitle: 'To double check it\'s structural integrity, I filled it with a bunch of notebooks books and pulled it out. It held up just fine.',
      image: Box2OpenFull,
    },
    {
      title: 'Kallax Inserts 10',
      subtitle: 'I added a locking handle so it can be pulled out with one hand. The first box tended to pull a little sideways and jam if you only pulled on one of the handles.',
      image: Box2OpenHandleOpen,
    },
    {
      title: 'Kallax Inserts 11',
      subtitle: 'The handle just rotates and locks onto the screw on the other side of the box.',
      image: Box2OutClosed,
    },
    {
      title: 'Kallax Inserts 12',
      subtitle: 'Looking even better than the first box!',
      image: Box2ClosedInShelf,
    },
  ];

  return (
    <>
      <ProjectHeader title="Kallax Inserts" tagline="Easy access storage for everyone's favorite IKEA storage solution" />
      <Carousel items={items} variant="stacked">
        <div className="project-prose">
          <h2>The Deep Shelf Problem</h2>
          <p>I have a five by five Kallax shelf, and I love being able to organize things into cubbies, but for small items the tall and deep shelves just weren't practical. I noticed this in particular with skincare. Reaching deep into the cubbies was liable to knock over things, and there was a lot of space above the shorter items that was just wasted.</p>
          <h2>The Solution</h2>
          <p>I turned one deep and tall cubby into 6 smaller but much more accessible shelves. Each box fills the cubby when closed, but pulls out and opens to reveal it's subdivided storage. Now I have convenient storage for all my small items, with almost no lost space.</p>
        </div>
      </Carousel>
    </>
  );
}

export default Kallax;
