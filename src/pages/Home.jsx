import classes from './Home.module.css';

import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx';
import MyWorks from '../components/MyWorks.jsx';
import Technologies from '../components/Technologies.jsx';
import Footer from "../components/Footer.jsx";

export default function Home() {

  return (
    <>
    <main className={classes.home}>
      <Hero />
      <About />
      <MyWorks />
      <Technologies />
    </main>
    <Footer />
    </>
  );
}