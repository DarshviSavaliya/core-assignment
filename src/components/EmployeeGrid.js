import React from 'react';
import EmployeeCard from './EmployeeCard';
import './EmployeeCard.css';

const EmployeeGrid = () => {
  const employees = [
    { id: 1, name: "Ethan Lee", role: "IT Specialist", image: require('./../images/Ellipse (1).png'), categoryIcon: require('./../images/Badges.png') },
    { id: 2, name: "Emily Baker", role: "Marketing Manager", image: require('./../images/Ellipse (2).png'), categoryIcon: require('./../images/Badges (1).png') },
    { id: 3, name: "Micheal Shaun", role: "Sales Director", image: require('./../images/Ellipse (3).png'), categoryIcon: require('./../images/Badges (2).png') },
    { id: 4, name: "Liam Carter", role: "Product Designer", image: require('./../images/Ellipse (4).png'), categoryIcon: require('./../images/Badges (3).png') },
    { id: 5, name: "Grace Kim", role: "Customer Lead", image: require('./../images/Ellipse (5).png'), categoryIcon: require('./../images/Badges (4).png') },
    { id: 6, name: "Noah Williams", role: "Finance Head", image: require('./../images/Ellipse (6).png'), categoryIcon: require('./../images/Badges (5).png') },
    { id: 7, name: "Isabella Rossi", role: "Operations Manager", image: require('./../images/Ellipse (7).png'), categoryIcon: require('./../images/Badges (6).png') },
    { id: 8, name: "Ava Thompson", role: "HR Executive", image: require('./../images/Ellipse (8).png'), categoryIcon: require('./../images/Badges (7).png') },
    { id: 9, name: "Olivia Martinez", role: "Data Scientist", image: require('./../images/Ellipse (3).png'), categoryIcon: require('./../images/Badges (2).png') },
    { id: 10, name: "Daniel Taylor", role: "DevOps Engineer", image: require('./../images/Ellipse (4).png'), categoryIcon: require('./../images/Badges (3).png') },
    { id: 11, name: "Sophia Anderson", role: "Content Strategist", image: require('./../images/Ellipse (5).png'), categoryIcon: require('./../images/Badges (4).png') },
    { id: 12, name: "William Thomas", role: "Security Analyst", image: require('./../images/Ellipse (6).png'), categoryIcon: require('./../images/Badges (5).png') },
  ];

  return (
    <div className="employee-grid-container">
      {employees.map(emp => (
        <EmployeeCard key={emp.id} employee={emp} />
      ))}
    </div>
  );
};

export default EmployeeGrid;