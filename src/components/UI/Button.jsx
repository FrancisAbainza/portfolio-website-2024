import { Link } from 'react-router-dom';
import classes from './Button.module.css';

export default function Button({ children, type, ...props }) {
  if (type === 'anchor') {
    return (
      <a {...props} className={classes.button}>{children}</a>
    );
  }

  if (type === 'link') {
    return (
      <Link {...props} className={classes.button}>{children}</Link>
    );
  }
}