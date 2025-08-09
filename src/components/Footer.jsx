import { useEffect, useRef } from 'react';
import logo from '../assets/images/ui/logo.png';
import facebook from '../assets/images/ui/facebook.png';
import linkedin from '../assets/images/ui/linkedin.png';
import mail from '../assets/images/ui/mail.png';
import classes from './Footer.module.css';
import { observeElement } from '../util/observeElement';


export default function Footer() {
  const footerRef = useRef();

  useEffect(() => {
    observeElement(footerRef.current, classes['visible']);
  }, [footerRef.current]);

  return(
    <footer className={classes.footer} ref={footerRef}>
      <div className={classes.wrapper}>
        <div className={classes.description}>
          <img src={logo} alt="logo" />
          <p>©2024 Abainza. All rights reserved.</p>
        </div>
        <div className={classes.links}>
          <a href="https://www.facebook.com/francisrafael.abainza" target='_blank' title="Facebook"><img src={facebook} alt="facebook" /></a>
          <a href="https://www.linkedin.com/in/francis-abainza-8813a0282/" target='_blank' title="Linked In"><img src={linkedin} alt="linked in" /></a>
          <a href="mailto:francisabainza714@gmail.com" title="Mail"><img src={mail} alt="mail" /></a>
        </div>
      </div>
    </footer>
  );
}