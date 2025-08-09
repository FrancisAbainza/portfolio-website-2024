import { useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/images/ui/logo.png'
import menu from '../assets/images/ui/menu.svg'
import close from '../assets/images/ui/close.svg'
import classes from './MainNavigation.module.css';
import IconButton from './UI/IconButton.jsx'

export default function MainNavigation() {
  const headerNav = useRef();
  const navigationRef = useRef()

  function handleOpenNav() {
    const navigation = navigationRef.current;
    navigation.classList.add(classes['open-nav']);
  }

  function handleCloseNav() {
    const navigation = navigationRef.current;
    navigation.classList.remove(classes['open-nav']);
  }

  useEffect(() => {
    window.addEventListener("scroll", () => {
      headerNav.current.classList.toggle(classes['sticky'], window.scrollY > 0);
    });
  }, []);

  return (
    <header className={classes.header} ref={headerNav}>
      <div className={classes.wrapper}>
        <Link to="/">
          <img src={logo} alt="logo" />
          <h2>Francis</h2>
        </Link>
        <nav className={classes.nav} ref={navigationRef}>
          <IconButton handleClick={handleCloseNav} src={close} alt="close" />
          <ul>
            <li>
              <NavLink to="/" className={({ isActive }) =>
                isActive ? classes.active : undefined
              }>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/resume" className={({ isActive }) =>
                isActive ? classes.active : undefined
              }>
                Resume
              </NavLink>
            </li>
            <li>
              <NavLink to="/works" className={({ isActive }) =>
                isActive ? classes.active : undefined
              }>
                Works
              </NavLink>
            </li>
          </ul>
        </nav>
        <IconButton handleClick={handleOpenNav} src={menu} alt="menu" />
      </div>
    </header>
  );
}