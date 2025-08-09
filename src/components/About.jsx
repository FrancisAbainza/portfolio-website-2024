import { useEffect, useRef } from 'react';
import classes from './About.module.css'
import about from '../assets/images/ui/about.png'
import Button from './UI/Button';
import { observeElement } from '../util/observeElement';

export default function About() {
  const aboutRef = useRef();

  useEffect(() => {
    observeElement(aboutRef.current, classes['visible']);
  }, [aboutRef.current])


  return (
    <section className={classes.about} ref={aboutRef}>
      <img src={about} alt="francis' picture" />
      <div>
        <h2>About Me</h2>
        <p>I am a 2nd Year BSIT student from Polytechnic University of the Philippines Santa Rosa Campus. I am a programming enthusiast, specializing in web and game development.</p>
        <Button type="link" to="/resume">View resume</Button>
      </div>
    </section>
  );
}