import modelingImg1 from './assets/images/works/3d/1.jpg';
import modelingImg2 from './assets/images/works/3d/2.jpg';
import modelingImg3 from './assets/images/works/3d/3.jpg';
import modelingImg4 from './assets/images/works/3d/4.jpg';
import modelingImg5 from './assets/images/works/3d/5.jpg';
import layoutImg1 from './assets/images/works/layout/1.jpg';
import layoutImg2 from './assets/images/works/layout/2.jpg';
import layoutImg3 from './assets/images/works/layout/3.jpg';
import layoutImg4 from './assets/images/works/layout/4.jpg';
import layoutImg5 from './assets/images/works/layout/5.jpg';
import uiImg1 from './assets/images/works/uidesign/1.jpg';
import uiImg2 from './assets/images/works/uidesign/2.jpg';
import uiImg3 from './assets/images/works/uidesign/3.jpg';
import uiImg4 from './assets/images/works/uidesign/4.jpg';
import uiImg5 from './assets/images/works/uidesign/5.jpg';
import uiImg6 from './assets/images/works/uidesign/6.jpg';
import webdevImg1 from './assets/images/works/webdev/1.jpg';
import webdevImg2 from './assets/images/works/webdev/2.jpg';
import webdevImg3 from './assets/images/works/webdev/3.jpg'; 

import webdev from './assets/images/ui/webdev.png'
import ui from './assets/images/ui/ui.png'
import modeling from './assets/images/ui/modeling.png'
import layout from './assets/images/ui/layout.png'
import video from './assets/images/ui/video.png'

export const worksImages1 = [
  {
    src: webdevImg2,
    alt: 'web development image'
  },
  {
    src: modelingImg2,
    alt: '3D modeling image'
  },
  {
    src: uiImg6,
    alt: 'UI/UX design image'
  },
  {
    src: webdevImg3,
    alt: 'web development image'
  },
  {
    src: uiImg1,
    alt: 'UI/UX design image'
  },
]

export const worksImages2 = [
  {
    src: modelingImg1,
    alt: '3D modeling image'
  },
  {
    src: uiImg4,
    alt: 'UI/UX design image'
  },
  {
    src: layoutImg4,
    alt: 'layout design image'
  },
  {
    src: uiImg2,
    alt: 'UI/UX design image'
  },
  {
    src: layoutImg3,
    alt: 'layout image'
  }
]

export const categories = [
  {
    title: 'Web Development',
    technologies: [
      'HTML',
      'CSS',
      'Javascript',
      'Bootstrap',
      'Tailwind',
      'jQuery',
      'Node.js',
      'Express.js',
      'React JS',
      'PostgreSQL',
      'Firebase'
    ],
    src: webdev,
    alt: 'web development image'
  },
  {
    title: 'UI/UX Design',
    technologies: [
      'Figma'
    ],
    src: ui,
    alt: 'UI/UX design image'
  },
  {
    title: '3D Modeling',
    technologies: [
      'Blender'
    ],
    src: modeling,
    alt: '3D modeling image'
  },
  {
    title: 'Layout Design',
    technologies: [
      'Canva',
      'Adobe Photoshop'
    ],
    src: layout,
    alt: 'layout design image'
  },
  {
    title: 'Video Editing',
    technologies: [
      'Adobe Premiere Pro'
    ],
    src: video,
    alt: 'video editing image'
  },
]

export const worksFields = [
  {
    title: 'Web Development',
    icon: webdev,
    works: [
      {
        title: 'Memory Game',
        image: webdevImg1,
        link: 'https://francisabainza.github.io/memory-game/'
      },
      {
        title: 'Rock Paper Scissors',
        image: webdevImg2,
        link: 'https://francisabainza.github.io/rock-paper-scissors/'
      },
      {
        title: 'My 1st Portfolio Website',
        image: webdevImg3,
        link: 'https://francisabainza.github.io/portfolio/'
      }
    ]
  },
  {
    title: 'UI/UX Design',
    icon: ui,
    works: [
      {
        title: 'Book Notes',
        image: uiImg1,
        link: 'https://www.figma.com/design/ihLGFdiaNqUyKwx0sewNXj/Mini-Projects?node-id=0-1&node-type=canvas&t=J3iCSJ6gzZHDbCmw-0'
      },
      {
        title: 'To-do list',
        image: uiImg2,
        link: 'https://www.figma.com/design/ihLGFdiaNqUyKwx0sewNXj/Mini-Projects?node-id=872-213&node-type=canvas&t=J3iCSJ6gzZHDbCmw-0'
      },
      {
        title: 'Rock Paper Scissors',
        image: uiImg3,
        link: 'https://www.figma.com/design/ihLGFdiaNqUyKwx0sewNXj/Mini-Projects?node-id=872-171&node-type=canvas&t=J3iCSJ6gzZHDbCmw-0'
      },
      {
        title: 'Memory Game',
        image: uiImg4,
        link: 'https://www.figma.com/design/ihLGFdiaNqUyKwx0sewNXj/Mini-Projects?node-id=872-352&node-type=canvas&t=J3iCSJ6gzZHDbCmw-0'
      },
      {
        title: 'Freedom',
        image: uiImg5,
        link: 'https://www.figma.com/design/ihLGFdiaNqUyKwx0sewNXj/Mini-Projects?node-id=415-175&node-type=canvas&t=J3iCSJ6gzZHDbCmw-0'
      },
      {
        title: '1st Portfolio Website',
        image: uiImg6,
        link: 'https://www.figma.com/design/pDi6nkBdNWD2aDgdBkLjRU/Portfolio-Website-2?node-id=0-1&t=qMOljbJxcS3Vc0pN-1'
      }
    ]
  },
  {
    title: '3D Modeling',
    icon: modeling,
    works: [
      {
        title: 'Mitsubishi Galant VR-4 gravel (1990)',
        image: modelingImg1
      },
      {
        title: 'Crossmind Studios Day 2 Tutorial',
        image: modelingImg2
      },
      {
        title: 'Haunted Diner',
        image: modelingImg3
      },
      {
        title: 'Interior Design 1',
        image: modelingImg4
      },
      {
        title: 'Interior Design 2',
        image: modelingImg5
      }
    ]
  },
  {
    title: 'Layout Design',
    icon: layout,
    works: [
      {
        title: 'El filibusterismo Cover Layout',
        image: layoutImg1
      },
      {
        title: 'Mount Apo Trifold Brochure',
        image: layoutImg2
      },
      {
        title: 'Cafeley Coffee Logo',
        image: layoutImg3
      },
      {
        title: 'Francis\' Collage',
        image: layoutImg4
      },
      {
        title: 'My Senior High School Journey Collage',
        image: layoutImg5
      }
    ]
  },
  {
    title: 'Video Editing',
    icon: video,
    works: [
      {
        title: 'Coffee Commercial',
        video: 'https://www.youtube-nocookie.com/embed/4LZOssJbi3c'
      },
      {
        title: '[SFM] WiFi',
        video: 'https://www.youtube-nocookie.com/embed/GbRWgUQgvjo'
      }
    ]
  }
]