import { useEffect, useRef } from 'react';
import { worksImages1, worksImages2 } from '../data.js'
import classes from './MyWorks.module.css';
import Button from './UI/Button.jsx';
import { observeElement } from '../util/observeElement';

export default function MyWorks() {
  const descRef = useRef();
  const slideshowRef = useRef();

  useEffect(() => {
    observeElement(descRef.current, classes['visibleDesc']);
  }, [descRef.current])

  useEffect(() => {
    observeElement(slideshowRef.current, classes['visibleSlideshow']);
  }, [slideshowRef.current])

  return (
    <section className={classes.works}>
      <div className={classes.description} ref={descRef}>
        <h2>My Works</h2>
        <p>Throughout the years, I made numerous projects related to Web Development, UI/UX Design, 3D Modeling, Layout Design, and Video Editing.</p>
        <Button type="link" to="/works">Check my Works</Button>
      </div>
      <div className={classes.slideshow} ref={slideshowRef}>
        <div className={classes.row}>
          <div className={`${classes.animatedImages} ${classes.animateLeft}`}>
            {worksImages1.map((img, index) => (
              <img src={img.src} alt={img.alt} key={index} />
            ))}
          </div>
          <div className={`${classes.animatedImages} ${classes.animateLeft}`}>
            {worksImages1.map((img, index) => (
              <img src={img.src} alt={img.alt} key={index} />
            ))}
          </div>
        </div>
        <div className={classes.row}>
          <div className={`${classes.animatedImages} ${classes.animateRight}`}>
            {worksImages2.map((img, index) => (
              <img src={img.src} alt={img.alt} key={index} />
            ))}
          </div>
          <div className={`${classes.animatedImages} ${classes.animateRight}`}>
            {worksImages2.map((img, index) => (
              <img src={img.src} alt={img.alt} key={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}