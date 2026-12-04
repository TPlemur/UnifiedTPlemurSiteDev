import { Link } from 'react-router-dom';
import Carousel from '../../components/Carousel';
import HiddenPad from '../../assets/Engineer/puzzlepics/hPadOpen.jpg';
import FrcClimb from '../../assets/Engineer/Robotics/frcClimb.jpg';
import OpenTable from '../../assets/Engineer/Table/openTable.jpg';
import KallaxPhoto from '../../assets/Engineer/Kallax/PXL_20260801_011725623.jpg';
import '../../components/ProjectPage.css';

function Engineer() {
  const items = [
    {
      title: 'Puzzles',
      subtitle: 'Designed and fabricated wooden puzzle boxes.',
      to: '/Engineer/Puzzles',
      image: HiddenPad,
    },
    {
      title: 'FIRST Robotics',
      subtitle: 'Designed and fabricated mechanisms for specific tasks.',
      to: '/Engineer/Robotics',
      image: FrcClimb,
    },
    {
      title: 'Folding Table',
      subtitle: 'A folding table that requires minimal action to deploy and pack up.',
      to: '/Engineer/Table',
      image: OpenTable,
    },
    {
      title: 'Kallax Inserts',
      subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      to: '/Engineer/Kallax',
      image: KallaxPhoto,
    },
  ];

  return (
    <>
      <section id="content">
        <h1>Woodworking and robots</h1>
        <Carousel items={items} />
        <ul className="project-index">
          {items.map((item) => (
            <li key={item.to}><Link to={item.to}>{item.title}</Link></li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default Engineer;
