import heroImg from '../assets/images/ui/hero.png';
import classes from './Hero.module.css';
import Button from './UI/Button';

export default function Hero() {
  return (
    <section className={classes.hero}>
      <div>
        <h1>My name is Francis Abainza.<br />I am an aspiring web developer.</h1>
        <Button type="link" to="/works">Check my works</Button>
      </div>
      <img src={heroImg} alt="hero image" />
    </section>
  );
}