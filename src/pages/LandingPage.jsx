import Logo from '../assets/svg/chevron-right-solid.svg?react';
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <main class='background-dotted-lightmode'>

      {/* MIDDLE SECTION */}
        <div className="card-console">
          <div class='screen-display '> {/* Screen Display */}
            <div class='screen-content '> {/* Screen Content */}
              <div className="glass-card">
                <div className="text-landing">
                  <div className="text-landing-top">
                    <p class='first-text'>
                      I’m Gerome Geisler Tejida
                    </p>
                  </div>

                  <div className="text-landing-bottom">
                    <p class='second-text'>
                      An amateur web developer based in the Philippines. Welcome to my personal website.
                        <br />
                        <br />
                      Sit back and Relax. Grab a Coffee while you’re at it.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="button-group">
            <div className="circle-vent">
              <span className="circle"></span>
              <span className="circle"></span>
              <span className="circle"></span>
              <span className="circle"></span>
            </div>

            <div className="landing_btn">
              <div className="base">
                <Link to ={"/home"} class='test'>
                  <div className="button">
                    <Logo className="icon-landing" />
                  </div>
                </Link>
              </div>
            </div>

            <div className="circle-vent">
              <span className="circle"></span>
              <span className="circle"></span>
              <span className="circle"></span>
              <span className="circle"></span>
            </div>

          </div>
        </div>
    </main>
  )
}

export default LandingPage