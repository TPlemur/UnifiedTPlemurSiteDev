import Carousel from '../../components/Carousel';
import { ProjectHeader, ProjectTabs } from '../../components/ProjectPage';
import SlideLidOn from '../../assets/Engineer/puzzlepics/slideLidOn.webp';
import SlideLidOff from '../../assets/Engineer/puzzlepics/slideLidOff.webp';
import SlideProto1 from '../../assets/Engineer/puzzlepics/slidePrototype1.webp';
import SlideProto2 from '../../assets/Engineer/puzzlepics/slidePrototype2.webp';
import RoundelTop from '../../assets/Engineer/puzzlepics/roundelTop.webp';
import RoundelBot from '../../assets/Engineer/puzzlepics/roundelBot.webp';
import RiddleParts from '../../assets/Engineer/puzzlepics/riddleParts.webp';
import RiddleSketch from '../../assets/Engineer/puzzlepics/riddleSketch.webp';
import HPadClosed from '../../assets/Engineer/puzzlepics/hPadClosed.webp';
import HPadOpen from '../../assets/Engineer/puzzlepics/hPadOpen.webp';
import HPadBack from '../../assets/Engineer/puzzlepics/hPadBack.webp';

function Puzzles() {
  const tabs = [
    {
      label: 'Sliding Blocks',
      content: (
        <Carousel
          variant="stacked"
          items={[
            { title: 'Lid on', subtitle: 'Slide the pieces around, and turn the center to open the box.', image: SlideLidOn },
            { title: 'Lid off', subtitle: '', image: SlideLidOff },
            { title: 'Design', subtitle: 'Designed on binder paper.', image: SlideProto1 },
            { title: 'Design (continued)', subtitle: '', image: SlideProto2 },
          ]}
        >
          <div className="project-prose">
            <h2>Initial design</h2>
            <p>This box was, as pictured, designed on binder paper. The actual design process largely involved sequentially adding new sliders blocking previous ones.</p>
            <h2>Prototype</h2>
            <p>There was no prototype of this design, which turned out to be an oversight. While the design worked fine in theory,
              the limitations of the materials caused some issues that could have been anticipated with a prototype.</p>
            <h2>Fabrication</h2>
            <p>Most pieces of the box were made with a bandsaw and drill press, however the top plate was cut on a 3 axis CNC router.</p>
            <h2>Product</h2>
            <p>The final product works as advertised: slide the pieces around, and turn the center to open the box. There were some material strength issues with the crosslinks on the bottom,
              and the top plate is slightly warped, but overall I'm proud of the box.</p>
            <h2>Reflection</h2>
            <p>A good result for a high school freshman.</p>
          </div>
        </Carousel>
      ),
    },
    {
      label: 'Nine Circles',
      content: (
        <Carousel
          variant="stacked"
          items={[
            { title: 'The lid', subtitle: 'Purpleheart, padauk, and oak, turned on a lathe.', image: RoundelTop },
            { title: 'Underneath', subtitle: '', image: RoundelBot },
          ]}
        >
          <div className="project-prose">
            <h2>Initial design</h2>
            <p>This project was largely centered around aesthetic concerns. I simply liked the idea of having nine circles overlapping on the lid of the box.</p>
            <h2>Prototype</h2>
            <p>The prototype for this box was a series of paper disks with cutouts and markings. A few different iterations were tried to find a good balance of interactability and difficulty.</p>
            <h2>Fabrication</h2>
            <p>I used a lathe to turn some purpleheart, padauk, and oak to the same diameter, then cut off slices. The lines on top were cut with a hacksaw and a file, then filled with black paint.</p>
            <h2>Product</h2>
            <p>The result of this project is a gorgeous lid, placed on top of a simple plywood box.</p>
            <h2>Reflection</h2>
            <p>I'm very happy with how this box turned out. It is aesthetically pleasing (in my opinion), robust, and provides an interesting puzzle.</p>
          </div>
        </Carousel>
      ),
    },
    {
      label: 'Riddle Box',
      content: (
        <Carousel
          variant="stacked"
          items={[
            { title: 'The mechanism', subtitle: 'Fully cut on a 3 axis CNC.', image: RiddleParts },
            { title: 'Sketch', subtitle: 'From my ideas notebook.', image: RiddleSketch },
          ]}
        >
          <div className="project-prose">
            <h2>Initial design</h2>
            <p>As usual the idea took shape as a series of drawings in my ideas notebook. The goal here was to make a box that had a riddle as the clue to open it.</p>
            <h2>Prototype</h2>
            <p>I tried making a few different prototypes, however the shapes required proved hard to fabricate by hand.</p>
            <h2>Fabrication</h2>
            <p>This locking mechanism is fully cut on a 3 axis CNC.</p>
            <h2>Product</h2>
            <p>The final product serves as a functional proof of concept.</p>
            <h2>Reflection</h2>
            <p>A lower friction material for the tumblers would hugely improve the user experience.</p>
          </div>
        </Carousel>
      ),
    },
    {
      label: 'Hidden Pad',
      content: (
        <Carousel
          variant="stacked"
          items={[
            { title: 'Closed', subtitle: '', image: HPadClosed },
            { title: 'Open', subtitle: '', image: HPadOpen },
            { title: 'Back', subtitle: '', image: HPadBack },
          ]}
        >
          <div className="project-prose">
            <h2>Initial design</h2>
            <p>This box also attempts to turn a riddle into a lock, this time with the aid of a dial padlock embedded in the box.</p>
            <h2>Prototype</h2>
            <p>There were two prototypes for this project. First a geometric paper design, to demonstrate that the geometry works as necessary, and second a few iterations of the dial for aesthetic purposes.</p>
            <h2>Fabrication</h2>
            <p>Most of this box was made using a bandsaw and a drill press; the engravings were done with a veiner chisel.</p>
            <h2>Product</h2>
            <p>This is probably the best box I've made so far, both in terms of aesthetics and functionality.</p>
            <h2>Reflection</h2>
            <p>There are two minor issues with this box. The mountings are friction fits, which, while effective, is not what I would have preferred. Secondly, the lid's sliding action tends to be a bit sticky.</p>
          </div>
        </Carousel>
      ),
    },
  ];

  return (
    <>
      <ProjectHeader title="Puzzles" tagline="Designed and fabricated wooden puzzle boxes." />
      <ProjectTabs tabs={tabs} ariaLabel="Puzzle boxes" />
    </>
  );
}

export default Puzzles;
