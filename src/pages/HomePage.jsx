import FB from '../assets/svg/facebook-f-brands-solid.svg?react';
import GH from '../assets/svg/github-brands-solid.svg?react';
import LI from '../assets/svg/linkedin-in-brands-solid.svg?react';
import Code from '../assets/svg/code-solid.svg?react';
import SideProject from '../assets/svg/cubes-solid.svg?react';
import Design from '../assets/svg/palette-solid.svg?react';

import { Link } from "react-router-dom";

function Home() {
  return(
    <main class='background-dotted-lightmode'>
      <div className="home-inner-frame">
        {/* HEADER */}
        <section class='header'>
          <ul>
            <Link to = {"/home"} style={{ textDecoration: 'none' }} ><li>Home</li></Link>
            <Link to = {"/projects"} style={{ textDecoration: 'none' }} ><li>Projects</li></Link>
            <Link to = {"/about"} style={{ textDecoration: 'none' }} ><li>About</li></Link>
            <Link to = {"/contact"} style={{ textDecoration: 'none' }} ><li>Contact</li></Link>
          </ul>
        </section>

        {/* MIDDLE */}
        <section class='home-middle'>
          <div className="home-first-group">
            <span className="home-text">
              <p>Welcome to my Website Portfolio</p>
              <p>I design and conceptualize stories brewed into a perfect balance of design, code, and bringing your imaginations to life. 
                <br /> 
                <br />
                So sit back, relax, grab a coffee, and enjoy exploring as much as you can.</p>
            </span>
          </div>
          <div className="home-second-group">
            <p>WHAT I DO</p>
            <div className="home-action-cards">
              <span>
                <div className="action-icon-frame"><Code class='action-icon' /></div>
                <div className="action-title">Code and Concepts</div>
                <div className="action-description">Code based projects based on sites with design concepts and playful ideas.</div>
              </span>
              <span>
                <div className="action-icon-frame"><Design class='action-icon' /></div>
                <div className="action-title">Creative Design</div>
                <div className="action-description">Theme based designs on everyday items, genre, and concepts based on various media.</div>
              </span>
              <span>
                <div className="action-icon-frame"><SideProject class='action-icon' /></div>
                <div className="action-title">Side Projects</div>
                <div className="action-description">Projects made across several mediums of design, code, and projects in general.</div>
              </span>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <section class='home-footer'>
          <div className="home-quick-socials">
            <group class='social-group'>
              <span><FB class='social-icon' /></span>
              <span><GH class='social-icon' /></span>
              <span><LI class='social-icon' /></span>
            </group>
            <Link to = {"/contact"}><button className="contact-me">CONTACT ME</button></Link>
          </div>

          <div className="home-credit-group">
            <p className="year-made">· 2025 ·</p>
            <p className="spacer">\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\</p>
            <group>
              <p className="name">GEROME GEISLER TEJIDA</p>
              <p className="divider"> · </p>
              <p className="credit">Credits</p>
            </group>
          </div>

        </section>
      </div>
    </main>
  )  
}

export default Home