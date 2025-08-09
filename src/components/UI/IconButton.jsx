import classes from './IconButton.module.css'

export default function IconButton({ handleClick, ...props }) {
  return (
    <button onClick={handleClick} className={classes.iconBtn}>
      <img {...props} />
    </button>
  );
}