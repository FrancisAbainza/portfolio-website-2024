import classes from './Slideshow.module.css';
import ImageSlider from './UI/ImageSlider';

export default function Slideshow({title, icon, works }) {
  return (
    <div className={classes.slideshow}>
      <div className={classes.titlebox}>
        <img src={icon} alt={title + ' website image'} />
        <h3>{title}</h3>
      </div>
      <ImageSlider works={works} />
    </div>
  );
}