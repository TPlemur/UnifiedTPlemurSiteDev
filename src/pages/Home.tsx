import CardComponent from '../components/cardComponent.tsx';
import '../components/cardComponent.css';
import lemurLogo from '../assets/PonderousLogo.png';
import PCLemur from '../assets/mainPage/PCLemur.png';
import ChefLemur from '../assets/mainPage/ChefLemur.png';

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
        title="Hackerman"
        subtitle="Hacking code"
        to="/Portfolio"
        image={PCLemur}
      />
      <CardComponent
        title="Chocolatier"
        subtitle="Buy some chocolate"
        to="/Chocolate"
        image={ChefLemur}
      />
      <CardComponent
        title="Engineer"
        subtitle="Woodworking and robots."
        to="/Engineer"
        image={lemurLogo}
      />
    </section>
    </>
  )
}

export default Home
