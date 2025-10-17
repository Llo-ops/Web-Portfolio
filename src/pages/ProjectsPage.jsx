import Left from '../assets/svg/chevron-left-solid.svg?react';
import Right from '../assets/svg/chevron-right-solid.svg?react';

function Projects() {
  return(
    <main className="background-dotted-lightmode">
        <section class='header'>
          <ul>
            <Link to = {"/home"} style={{ textDecoration: 'none' }} ><li>Home</li></Link>
            <Link to = {"/projects"} style={{ textDecoration: 'none' }} ><li>Projects</li></Link>
            <Link to = {"/about"} style={{ textDecoration: 'none' }} ><li>About</li></Link>
            <Link to = {"/contact"} style={{ textDecoration: 'none' }} ><li>Contact</li></Link>
          </ul>
        </section>

        <div className="home-credit-group">
            <p className="year-made">· 2025 ·</p>
            <p className="spacer">\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\</p>
            <group>
              <p className="name">GEROME GEISLER TEJIDA</p>
              <p className="divider"> · </p>
              <p className="credit">Credits</p>
            </group>
          </div>
    </main>
  )
}

export default Projects