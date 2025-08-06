import React from "react";
import { CiSearch, CiEdit } from "react-icons/ci";
import { IoIosNotificationsOutline, IoIosAddCircleOutline } from "react-icons/io";
import { FiMessageCircle } from "react-icons/fi";
import "./Agent_dashboard.css";

const adsData = [
  { day: "Mon", value: 61, height: 60 },
  { day: "Tue", value: 105, height: 105 },
  { day: "Wed", value: 21, height: 21 },
  { day: "Thu", value: 50, height: 50 },
  { day: "Fri", value: 88, height: 88 },
  { day: "Sat", value: 89, height: 89 },
  { day: "Sun", value: 100, height: 100 },
];

const AgentDashboard = () => (
  <div className="agent-dashboard">
    <div className="agent-dashboard-header">
      <div className="agent-dashboard-title">Dashboard</div>
      <div className="agent-dashboard-header-actions">
        <div className="agent-dashboard-searchbar">
          <span className="agent-dashboard-search-icon"><CiSearch size={24} /></span>
          <span className="agent-dashboard-search-text">Search</span>
        </div>
        <div className="agent-dashboard-header-icons">
          <button className="agent-dashboard-header-icon">
            <IoIosNotificationsOutline size={24} />
          </button>
          <button className="agent-dashboard-header-icon">
            <FiMessageCircle size={24} />
          </button>
        </div>
        <button className="agent-dashboard-add-listing">
          <span className="agent-dashboard-add-listing-icon">
            <IoIosAddCircleOutline size={24} />
          </span>
          <span>Add a Listing</span>
        </button>
      </div>
    </div>
    <div className="agent-dashboard-welcome">
      <div className="agent-dashboard-welcome-left">
        <div className="agent-dashboard-welcome-title">Welcome Back James!</div>
        <div className="agent-dashboard-welcome-details">
          <div>You have listed <span className="agent-dashboard-highlight">7</span> apartments this week!</div>
          <div>Your listings have been viewed <span className="agent-dashboard-highlight">3,800</span> times this week!</div>
          <div>Check <span className="agent-dashboard-highlight">Stat</span> to get more details on your ads.</div>
        </div>
      </div>
      <div className="agent-dashboard-welcome-right">
        <img src={require('./images/b4b8fc4fc1d28869bff72690b587dea13a1937dc.png')} alt="Welcome" />
      </div>
    </div>
    <div className="agent-dashboard-main">
      <div className="agent-dashboard-main-left">
        <div className="agent-dashboard-section agent-dashboard-account-section">
          <div className="agent-dashboard-section-title-row">
            <div className="agent-dashboard-section-title">Account Details</div>
            <span className="agent-dashboard-edit-icon">
              <CiEdit size={24} color="blue" />
            </span>
          </div>
          <div className="agent-dashboard-section-details">
            <div>
              <div className="agent-dashboard-label">Name</div>
              <div className="agent-dashboard-value">James Adeleke</div>
            </div>
            <div>
              <div className="agent-dashboard-label">Email</div>
              <div className="agent-dashboard-value">adeleke419@gmail.com</div>
            </div>
            <div>
              <div className="agent-dashboard-label">Address</div>
              <div className="agent-dashboard-value">21, Femi Rd, Ajah, Lagos,</div>
            </div>
            <div>
              <div className="agent-dashboard-label">Registered Agency</div>
              <div className="agent-dashboard-value">Ade Realtors</div>
            </div>
          </div>
        </div>
      </div>
      <div className="agent-dashboard-main-right">
        <div className="agent-dashboard-section">
          <div className="agent-dashboard-section-title">Ads View</div>
          <div className="agent-dashboard-ads-view">
            {adsData.map((bar, idx) => (
              <div className="agent-dashboard-bar-group" key={bar.day}>
                <div className="agent-dashboard-bar-label">{bar.day}</div>
                <div className="agent-dashboard-bar-bg">
                  <div
                    className="agent-dashboard-bar-fill"
                    style={{ height: `${bar.height}px` }}
                  ></div>
                </div>
                <div className="agent-dashboard-bar-value">{bar.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div className="agent-dashboard-activities">
      <div className="agent-dashboard-activity-section">
        <div className="agent-dashboard-activity-title">Other Activities</div>
        <div className="agent-dashboard-activity-list">
          <div className="agent-dashboard-activity-card">
            <div className="agent-dashboard-activity-card-title">Trends</div>
            <div className="agent-dashboard-activity-card-link">View Latest Market Trends</div>
            <div className="agent-dashboard-activity-card-link">Check the latest updates about agent Privacy Policy</div>
          </div>
          <div className="agent-dashboard-activity-card">
            <div className="agent-dashboard-activity-card-title">Requests</div>
            <div className="agent-dashboard-activity-card-link">View Latest Market Trends</div>
            <div className="agent-dashboard-activity-card-link">Check the latest updates about agent Privacy Policy</div>
          </div>
          <div className="agent-dashboard-activity-card">
            <div className="agent-dashboard-activity-card-title">Performance</div>
            <div className="agent-dashboard-activity-card-link">View Latest Market Trends</div>
            <div className="agent-dashboard-activity-card-link">Check the latest updates about agent Privacy Policy</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AgentDashboard;