import { useRouteError } from 'react-router-dom';
import classes from './Error.module.css';
import MainNavigation from '../components/MainNavigation';

export default function Error() {
  const error = useRouteError();
  console.log(error)
  return (
    <>
      <MainNavigation />
      <div className={classes.error}>
        <h1>An error has occured</h1>
        <p>{error.data}</p>
      </div>
    </>
  );
}