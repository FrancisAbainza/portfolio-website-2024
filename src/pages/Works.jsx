import classes from './Works.module.css';
import Slideshow from '../components/Slideshow';
import Footer from '../components/Footer.jsx';
import { worksFields } from '../data.js'

export default function Works() {
  return (
    <>
    <section className={classes.works}>
      <h1>My Works</h1>
      <div>
        {worksFields.map((field, index) => (
          <Slideshow key={index} title={field.title} icon={field.icon} works={field.works} />
        ))}
      </div>
    </section>
    <Footer />
    </>
  );
}