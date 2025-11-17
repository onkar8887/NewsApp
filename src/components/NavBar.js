import React, { Component } from 'react'
// import PropTypes from 'prop-types'
import {Link} from "react-router-dom";
import { ThemeContext } from '../App';

export class NavBar extends Component {
  static propTypes = {

  }

  render() {
    return (
      <ThemeContext.Consumer>
        {({ darkMode, toggleDarkMode }) => (
          <div className='done' style={{ backgroundColor: darkMode ? '#1a1a1a' : '#252d25ff'}}>
              <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark' : ''}`} style={{ backgroundColor: darkMode ? '#333' : '#afc7b1' }}>
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">NewsMonkey</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                        <Link className="nav-link " aria-current="page" to="/">Home</Link>
                      </li>
                        <li className="nav-item"><Link className="nav-link" to="/business">Business</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/entertainment">Entertainment</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/health">Health</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/science">Science</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/sports">Sports</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/technology">Technology</Link></li>
                    </ul>
                    <button
                      className={`btn ${darkMode ? 'btn-light' : 'btn-dark'} ms-3`}
                      onClick={toggleDarkMode}
                    >
                      {darkMode ? '☀️ Light' : '🌙 Dark'}
                    </button>
                    </div>
                </div>
              </nav>
          </div>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default NavBar;
