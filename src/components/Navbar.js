import React from 'react';
import './Navbar.css';

// Import your Figma exports
import ClockIcon from './../images/clock.png';
import NotepadIcon from './../images/notepad.png';
import NotificationIcon from './../images/notification.png';
import ProfilePic from './../images/profile_picture.png';

const Navbar = () => {
  return (
    <nav className="navbar-container">
      <div className="navbar-left">
        <span className="page-title">People</span>
      </div>

      <div className="navbar-right">
        {/* Timezone Pill */}
        <div className="timezone-pill">MST</div>

        {/* Combined Clock and Notepad Pill */}
        <div className="timer-pill">
          <div className="timer-content">
            <img src={ClockIcon} alt="Clock" className="nav-img-icon" />
            <span className="timer-text">02:03:02</span>
          </div>
          <button className="notepad-btn">
            <img src={NotepadIcon} alt="Notepad" className="nav-img-icon" />
          </button>
        </div>

        {/* Notification Circle */}
        <div className="icon-circle">
          <img src={NotificationIcon} alt="Notifications" className="nav-img-icon" />
          <span className="red-dot"></span>
        </div>

        {/* Profile Picture */}
        <div className="profile-wrapper">
          <img src={ProfilePic} alt="User Profile" className="profile-img" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;