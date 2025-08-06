import React from "react";
import { MdDashboard } from "react-icons/md";
import { FaListUl } from "react-icons/fa";
import { FaChartBar } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { MdSubscriptions } from "react-icons/md";
import { CiSettings } from "react-icons/ci";
import { CiLogout } from "react-icons/ci";
import "./Agent_sidebar.css";

const AgentSidebar = () => (
  <div className="agent-sidebar">
    <div className="agent-sidebar-top">
      <div className="navbar-logo-area">
        <div className="navbar-svg">
          <svg xmlns="http://www.w3.org/2000/svg" width="45" height="24" display="flex-start" viewBox="0 0 75 34" fill="none">
            <path d="M63.2705 33.4961H74.4359L37.2179 0L0 33.4961H11.1654L37.2179 10.0116L63.2705 33.4961ZM18.609 6.73645V0H7.44359V16.7481L18.609 6.73645Z" fill="#FCA311"/>
          </svg>
        </div>
        <div className="navbar-logo">
          <span className="apart-logo">Apart</span>
          <span className="mate-logo">Mate</span>
        </div>
      </div>
      <div className="agent-sidebar-menu">
        <div className="agent-sidebar-menu-item active">
          <span className="agent-sidebar-menu-icon"><MdDashboard size={24} /></span>
          <span>Dashboard</span>
        </div>
        <div className="agent-sidebar-menu-item">
          <span className="agent-sidebar-menu-icon"><FaListUl size={24} /></span>
          <span>My Listings</span>
        </div>
        <div className="agent-sidebar-menu-item">
          <span className="agent-sidebar-menu-icon"><FaChartBar size={24} /></span>
          <span>Stats</span>
        </div>
        <div className="agent-sidebar-menu-item">
          <span className="agent-sidebar-menu-icon"><FaUser size={24} /></span>
          <span>Profile</span>
        </div>
        <div className="agent-sidebar-menu-item">
          <span className="agent-sidebar-menu-icon"><MdSubscriptions size={24} /></span>
          <span>Subscription</span>
        </div>
      </div>
    </div>
    <div className="agent-sidebar-bottom">
      <div className="agent-sidebar-user">
        <img
          className="agent-sidebar-user-img"
          src={require('./images/12eaa0abb1a26621e4114b5fb974b5f9d5e9a154.png')} // Replace with actual path to agent avatar
          alt="Agent"
        />
        <div className="agent-sidebar-user-info">
          <div className="agent-sidebar-user-name">James Adeleke</div>
          <div className="agent-sidebar-user-role">Agent</div>
        </div>
      </div>
      <div className="agent-sidebar-actions">
        <button className="agent-sidebar-action-btn">
            <span className="agent-sidebar-menu-icon"><CiSettings size={24} color="white" /></span>
        </button>
        <button className="agent-sidebar-action-btn">
            <span className="agent-sidebar-menu-icon"><CiLogout size={24} color="white" /></span>
        </button>
      </div>
    </div>
  </div>
);

export default AgentSidebar;