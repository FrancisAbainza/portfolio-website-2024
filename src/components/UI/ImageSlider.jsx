import { useEffect, useRef } from 'react';
import classes from './ImageSlider.module.css';
import Button from './Button';

export default function ImageSlider({ works }) {
  let slide = 0;
  const TOTAL_SLIDES = works.length;
  const sliderRef = useRef();
  const sliderNavBtnRefs = useRef([]);
  const leftBtnRef = useRef();
  const rightBtnRef = useRef();

  useEffect(() => {
    updateArrowBtnStates();
    updateSlideNavBtnStates();
  }, [])

  function handleSlideLeft() {
    if (slide === 0) {
      return;
    }
    handleChangeSlide(slide - 1);
  }

  function handleSlideRight() {
    if (slide === TOTAL_SLIDES - 1) {
      return;
    }
    handleChangeSlide(slide + 1);
  }

  function handleChangeSlide(selectedSlide) {
    slide = selectedSlide;
    sliderRef.current.style.transform = `translateX(-${100 * (slide)}%)`;
    updateArrowBtnStates();
    updateSlideNavBtnStates();
  }

  function updateArrowBtnStates() {
    leftBtnRef.current.classList.remove(classes['disabled']);
    rightBtnRef.current.classList.remove(classes['disabled']);

    if (slide === 0) {
      leftBtnRef.current.classList.add(classes['disabled']);
    }

    if (slide === TOTAL_SLIDES - 1) {
      rightBtnRef.current.classList.add(classes['disabled']);
    }
  };

  function updateSlideNavBtnStates() {
    const selectedButton = sliderNavBtnRefs.current[slide];

    sliderNavBtnRefs.current.forEach(button => {
      button.classList.remove(classes['activeNav']);
    });

    selectedButton.classList.add(classes['activeNav']);
  }

  function handleSlideClick(event) {
    const overlay = event.currentTarget.firstElementChild;
    overlay.classList.toggle(classes['activeOverlay']);
  }

  return (
    <div className={classes.container}>
      <div ref={sliderRef} className={classes.slider}>
        {works.map((work, index) => (
          <div key={index} onClick={handleSlideClick} className={classes.slide}>
            {work.image &&
              <>
                <div className={classes.overlay}>
                  <h3>{work.title}</h3>
                  {work.link &&
                    <Button type="anchor" href={work.link} target="_blank">Visit project</Button>}
                </div>
                <img src={work.image} alt={work.title + ' image'} />
              </>
            }
            {work.video && <iframe src={work.video} allow="autoplay; fullscreen" ></iframe>}
          </div>
        ))}
      </div>
      <button ref={leftBtnRef} onClick={handleSlideLeft} className={classes.leftBtn} >
        <svg viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
          <mask id="mask0_625_538" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="25">
            <rect y="0.160156" width="24" height="24" fill="#D9D9D9" />
          </mask>
          <g mask="url(#mask0_625_538)">
            <path d="M16.1125 22.1602L6.11255 12.1602L16.1125 2.16016L17.8875 3.93516L9.66255 12.1602L17.8875 20.3852L16.1125 22.1602Z" fill="#1C1B1F" />
          </g>
        </svg>
      </button>
      <button ref={rightBtnRef} onClick={handleSlideRight} className={classes.rightBtn}>
        <svg viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
          <mask id="mask0_625_544" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="25">
            <rect y="0.160156" width="24" height="24" fill="#D9D9D9" />
          </mask>
          <g mask="url(#mask0_625_544)">
            <path d="M8.025 22.1602L6.25 20.3852L14.475 12.1602L6.25 3.93516L8.025 2.16016L18.025 12.1602L8.025 22.1602Z" fill="#1C1B1F" />
          </g>
        </svg>
      </button>
      <div className={classes.sliderNav}>
        {works.map((_, index) => (
          <button key={index} ref={(el) => (sliderNavBtnRefs.current[index] = el)} className={classes.activeNav} onClick={() => { handleChangeSlide(index) }}></button>
        ))}
      </div>
    </div>
  );
}