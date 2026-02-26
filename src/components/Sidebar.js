import { useState } from "react";
import "./Sidebar.css";
import logoImg from "./../images/logo.png";
import homeIcon from "./../images/home.png";
import myInfoIcon from "./../images/myinfo.png";
import peopleIcon from "./../images/people.png";
import teamIcon from "./../images/team.png";
import projectIcon from "./../images/project.png";
import hiringIcon from "./../images/hiring.png";
import reportIcon from "./../images/report.png";
import settingsIcon from "./../images/settings.png";
import arrowImg from "./../images/arrow_left.png"; // Yeh top toggle ke liye hai
import arrowRightIcon from "./../images/arrow_right.png"; // Yeh items ke liye add karein

const Sidebar = () => {

  const [isOpen, setIsOpen] = useState(true);
  const menuItems = [
    { name: "Home", icon: homeIcon, hasArrow: false },
    { name: "My Info", icon: myInfoIcon, hasArrow: true },
    { name: "People", icon: peopleIcon, hasArrow: false },
    { name: "Team Management", icon: teamIcon, hasArrow: true },
    { name: "Project Setup", icon: projectIcon, hasArrow: true },
    { name: "Hiring", icon: hiringIcon, hasArrow: false },
    { name: "Report", icon: reportIcon, hasArrow: false },
  ];

  return (
    <>
      {!isOpen && (
        <div className="mobile-open" onClick={() => setIsOpen(true)}>
          <img src={arrowRightIcon} alt="open sidebar" />
        </div>
      )}

      <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-top">
        <div className="logo-section">
          <img src={logoImg} alt="logo" className="logo" />
          {/* Top Toggle Arrow */}
          <img src={arrowImg} alt="arrow" className="toggle-arrow"  onClick={() => 
            
            setIsOpen(!isOpen)}/>
        </div>

        <ul>
          {menuItems.map((item) => (
            <li
              key={item.name}
              className={item.name === "People" ? "active" : "nav-item"}
            >
              <div className="nav-left">
                <img src={item.icon} alt={item.name} className="menu-icon" />
                <span>{item.name}</span>
              </div>

              {/* YAHAN IMG TAG USE KIYA HAI ARROW KE LIYE */}
              {item.hasArrow && (
                <img 
                  src={arrowRightIcon} 
                  alt="chevron" 
                  className="item-arrow" 
                />
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="settings">
        <img src={settingsIcon} alt="settings" className="menu-icon" />
        <span>Settings</span>
      </div>
    </div>
    </>
  );
};

export default Sidebar;