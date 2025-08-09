import classes from './Resume.module.css';
import resumeImg from '../assets/images/ui/resume.jpg';
import resumeDoc from '../assets/documents/resume.pdf'

import Button from '../components/UI/Button';
import Footer from "../components/Footer.jsx";


export default function Resume() {
  return (
    <>
    <section className={classes.resume}>
      <h1>Resume</h1>   
      <img src={resumeImg} alt="Francis Abainza's resume" />
      <Button type="anchor" href={resumeDoc} target="_blank">Download resume</Button>
    </section>
    <Footer />
    </>
  );
}