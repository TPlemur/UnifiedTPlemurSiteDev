import CardComponent from '../components/cardComponent.tsx';
import '../components/cardComponent.css';
import PCLemur from '../assets/mainPage/PCLemur.png';
import ChefLemur from '../assets/mainPage/ChefLemur.png';
import EngineerLemur from '../assets/mainPage/EngineerLemur.png';

function Home() {


  return (
    <>
    <section id="content">
      <h1>Welcome to TPlemur.com</h1>
      <p>
        Character select!
        Pick a Thomas, any Thomas.
      </p>
    </section>
    <section id="cards">
      <CardComponent
        pixelated
        title="Hackerman"
        subtitle="Hacking code"
        to="/Portfolio"
        image={PCLemur}
      />
      <CardComponent
        pixelated
        title="Chocolatier"
        subtitle="Buy some chocolate"
        to="/Chocolate"
        image={ChefLemur}
      />
      <CardComponent
        pixelated
        title="Engineer"
        subtitle="Woodworking and robots."
        to="/Engineer"
        image={EngineerLemur}
      />
    </section>
    </>
  )
}

export default Home
