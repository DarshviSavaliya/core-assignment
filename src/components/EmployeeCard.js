import React from 'react';
import './EmployeeCard.css';

const EmployeeCard = ({ employee }) => {
  return (
    <div className="employee-card">
      <div className="avatar-wrapper">
        <img src={employee.image} alt={employee.name} className="employee-avatar" />
        {/* Figma se download kiya hua chota icon yahan aayega */}
        <div className="category-badge">
          <img src={employee.categoryIcon} alt="category" />
        </div>
      </div>
      
      <div className="employee-info">
        <h3 className="employee-name">{employee.name}</h3>
        <p className="employee-role">{employee.role}</p>
      </div>

      <div className="status-dots">
        <span className="dot yellow"></span>
        <span className="dot green"></span>
        <span className="dot blue"></span>
        <span className="dot orange"></span>
      </div>
    </div>
  );
};

export default EmployeeCard;