import { useEffect, useRef } from 'react';
import classes from './Technologies.module.css';
import { categories } from '../data.js';
import { observeElement } from '../util/observeElement';

export default function Technologies() {
  const techRef = useRef();

  useEffect(() => {
    observeElement(techRef.current, classes['visible']);
  }, [techRef.current])

  return (
    <section className={classes.technologies} ref={techRef}>
      <div className={classes.description}>
        <h2>Technologies I Use</h2>
        <p>The projects I made were created using these technologies.</p>
      </div>
      {categories.map((category, index) => (
        <div key={index} className={`${classes.card} ${classes['item' + index]}`}>
          <div className={classes.content}>
            <img src={category.src} alt={category.alt} />
            <p>{category.title}</p>
          </div>
          <div className={classes.overlay}>
            <h3>{category.title}</h3>
            <ul>
              {category.technologies.map((technology, index) => (
                <li key={technology + index}>{technology}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}