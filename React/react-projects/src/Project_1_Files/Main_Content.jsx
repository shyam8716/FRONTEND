import React from 'react'
import './Main_Content.css'
import Projects from './Projects'
const Main_Content = () => {
  const Header = () => {
    return (
      <div class='Header'>
        <h1>Name:R.Megha Shyam</h1>
        <h2>Email id:meghashyam997@gnmail.com</h2>
        <h3>Phone:7416785615</h3>
        <hr />
        </div>

    )
  }
  const Navbar=()=>{
    return(
    <div class="navbar">
<nav class="files">
  <button>
    <a href="https://www.naukri.com/mnjuser/profile?id=&altresid" target="_blank" rel="noopener noreferrer">
      <i className="fa-solid fa-briefcase"></i> Naukri
    </a>
  </button>

  <button>
    <a href="https://www.foundit.in/seeker/profile" target="_blank" rel="noopener noreferrer">
      <i className="fa-solid fa-magnifying-glass"></i> Foundit
    </a>
  </button>

  <button>
    <a href="https://www.linkedin.com/in/megha-shyam-a05783382/" target="_blank" rel="noopener noreferrer">
      <i className="fa-brands fa-linkedin"></i> LinkedIn
    </a>
  </button>

  <button>
    <a href="https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-homepage--homepage-frontend" target="_blank" rel="noopener noreferrer">
      <i className="fa-solid fa-user-tie"></i> Indeed
    </a>
  </button>

  <button>
    <a href="https://www.instagram.com/meghashyam5057/" target="_blank" rel="noopener noreferrer">
      <i className="fa-brands fa-instagram"></i> Instagram
    </a>
  </button>

  <button>
    <a href="https://www.facebook.com/profile.php?id=61552163112905" target="_blank" rel="noopener noreferrer">
      <i className="fa-brands fa-facebook"></i> Facebook
    </a>
  </button>
   <button>
    <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">
      <i className="fa-brands fa-youtube"></i>Youtube
    </a>
  </button>
</nav>
      </div>
    )
  }
  const Summary = () => {
    return (
      <div>
        <u>Summary:</u>
        <p>
          Dedicated and enthusiastic Frontend Developer skilled in HTML, CSS,
          JavaScript, and React.js with hands-on experience in building
          responsive web applications. Currently learning Java to expand into
          Full Stack Development. Strong team player with a passion for
          continuous learning and problem-solving.
        </p>
      </div>
    )
  }
  const Education = () => {
    return (
      <div class='Education'>
        <div className='education_details'>
          <mark>Education:</mark>

          <div className='education_row'>
            <div className='qualification_column'>
              <p className='qualification'>
                Bachelor of Computer Science
                <br />
                CGPA: 6.9
              </p>

              <p className='qualification'>
                Intermediate (MPC)
                <br />
                Percentage: 69.5
              </p>

              <p className='qualification'>
                10th (SSC)
                <br />
                Percentage: 8.3
              </p>
            </div>

            <div className='duration_column'>
              <p className='duration'>June 2021 – June 2025</p>
              <p className='duration'>August 2019 – June 2021</p>
              <p className='duration'>July 2018 – July 2019</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  const Experience = () => {
    return (
      <div>
        <h4>Experience</h4>
        <hr />
        <p>
          <strong>
            Dhee Coding Labs (BTM Branch, Bangalore) — Python Full Stack
          </strong>
        </p>
        <div class='experiences'>
          <p id='experience'>Internship</p>
          <p className='experience-details'>Feb 2026 – Nov 2026</p>
        </div>
        <ul type="disc">
          <li>Currently upskilling myself in Python Full Stack Development</li>
          <li>Working on full stack development projects to enhance my development knowledge</li>
          <li>Skills attained: HTML, CSS, JavaScript, React</li>
        </ul>
        <hr/>
      </div>
    )
  }
  const Skills=()=>{
    return(
      <div class='skills'>
        <p><big>Programming Languages:</big>HTML,CSS,JavaScript</p>
        <p><small>Libraries/Frameworks:</small>React.js</p>
        <p><strike>Frontend:</strike>Databases:MySQL/SQL</p>
        <p><i>Backend Technologies:</i>Python</p>
      </div>
    )
  }
  return (
    <div>
      <Header />
      <Navbar/>
      <Summary />
      <Education />
      <Experience />
      <Skills/>
      <Projects/>
    </div>
  )
}

export default Main_Content
