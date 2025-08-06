import React from 'react';
import './Roommate.css';

const roommates = [
  {
    img: require('./Images/Roommate.png'),
    name: "Yinka",
    gender: "Male",
    level: "200 L",
    amount: "31,500",
    type: "Self Contained",
    location: "Lagos",
    school: "Unilag",
    profile: "He should be calm and very neat.",
  },
  {
    img: require('./Images/dd989ae8febefaf6866dee1ff4c1dd324bf062d9.png'),
    name: "Josephine",
    gender: "Female",
    level: "100 L",
    amount: "25,000",
    type: "Single Room",
    location: "Benin",
    school: "Uniben",
    profile: "A nice and neat person and also with good character.",
  },
  {
    img: require('./Images/55cd965113e8951ab4403356aadc31f2fcb2ff80.png'),
    name: "Idris",
    gender: "Male",
    level: "200 L",
    amount: "42,000",
    type: "Flat",
    location: "Ibadan",
    school: "UI",
    profile: "Great mind, Sociology department",
  },
  {
    img: require('./Images/83fb3e04056cc892636460bee5791aa3f243854c.png'),
    name: "Akeem",
    gender: "Male",
    level: "300 L",
    amount: "36,000",
    type: "Self Contained",
    location: "Lagos",
    school: "Unilag",
    profile: "Brilliant, neat, calm and God fearing person.",
  },
  {
    img: require('./Images/Roommate.png'),
    name: "Joy",
    gender: "Female",
    level: "HND 1",
    amount: "54,000",
    type: "Self Contained",
    location: "Lagos",
    school: "Lautech",
    profile: "Good, responsible, neat female roommate.",
  },
  {
    img: require('./Images/Roommate.png'),
    name: "Rachael",
    gender: "Female",
    level: "OND 1",
    amount: "39,000",
    type: "Self Contained",
    location: "Delta",
    school: "Fupre",
    profile: "Easy going person.",
  },
  {
    img: require('./Images/83fb3e04056cc892636460bee5791aa3f243854c.png'),
    name: "Henry",
    gender: "Male",
    level: "100 L",
    amount: "28,000",
    type: "Single Room",
    location: "Benin",
    school: "Uniben",
    profile: "Christian and must be an engineering student.",
  },
  {
    img: require('./Images/55cd965113e8951ab4403356aadc31f2fcb2ff80.png'),
    name: "Rasheed",
    gender: "Male",
    level: "100 L",
    amount: "25,800",
    type: "Self Contained",
    location: "Osun",
    school: "OAU",
    profile: "An easy going person with good personal hygiene.",
  },
  {
    img: require('./Images/Roommate.png'),
    name: "Mary",
    gender: "Female",
    level: "200 L",
    amount: "51,000",
    type: "Flat",
    location: "Ogun",
    school: "OOU",
    profile: "Outgoing, friendly and not troublesome, i don't want anybody that enjoys malice.",
  },
];

const Roommate = () => (
  <div className="roommate-bg">
    <div className="roommate-container">
        <img className="roommate-image" src={require('./Images/background picture.png')} alt="Roommate" />
    </div>
    <div className="roommate-header">
      <div className="roommate-title">Potential Roommates</div>
      <div className="roommate-bar"></div>
      <div className="roommate-subtitle-row">
        <div className="roommate-subtitle">
          Connect with Like-Minded Individuals for Shared Accommodations
        </div>
        
      </div>
      <div className="roommate-search-container">
      <div className="roommate-searchbar">
          <span className="listing-location-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M16.6 18L10.3 11.7C9.8 12.1 9.225 12.4167 8.575 12.65C7.925 12.8833 7.23333 13 6.5 13C4.68333 13 3.146 12.3707 1.888 11.112C0.63 9.85333 0.000666667 8.316 0 6.5C0 4.68333 0.629333 3.146 1.888 1.888C3.14667 0.63 4.684 0.000666667 6.5 0C8.31667 0 9.854 0.629333 11.112 1.888C12.37 3.14667 12.9993 4.684 13 6.5C13 7.23333 12.8833 7.925 12.65 8.575C12.4167 9.225 12.1 9.8 11.7 10.3L18 16.6L16.6 18ZM6.5 11C7.75 11 8.81267 10.5623 9.688 9.687C10.5633 8.81167 11.0007 7.74933 11 6.5C11 5.25 10.5623 4.18733 9.687 3.312C8.81167 2.43667 7.74933 1.99933 6.5 2C5.25 2 4.18733 2.43767 3.312 3.313C2.43667 4.18833 1.99933 5.25067 2 6.5C2 7.75 2.43767 8.81267 3.313 9.688C4.18833 10.5633 5.25067 11.0007 6.5 11Z" fill="#FBFFFE"/>
            </svg>
          </span>
          <span className="roommate-search-text">Search</span>
        </div>
    </div>
    </div>
    
    <div className="roommate-table">
      <div className="roommate-table-header">
        <div>Username</div>
        <div>Gender</div>
        <div>Current<br />Level</div>
        <div>House<br />Amount</div>
        <div>Hostel type<br />Location<br />School</div>
        <div>Desired<br />Roommate<br />Profile</div>
        <div>Chat</div>
      </div>
      <div className="roommate-table-body">
        {roommates.map((r, i) => (
          <div className="roommate-row" key={i}>
            <div className="roommate-user">
              <img src={r.img} alt={r.name} className="roommate-avatar" />
              <span>{r.name}</span>
            </div>
            <div>{r.gender}</div>
            <div>{r.level}</div>
            <div className="roommate-amount">
              <span className="roommate-naira">N</span>
              <span>{r.amount}</span>
            </div>
            <div>
              {r.type}<br />{r.location}<br />{r.school}
            </div>
            <div>{r.profile}</div>
            <button className="roommate-message-btn">Message</button>
          </div>
        ))}
      </div>
    </div>
    <div className="roommate-pagination">
      <button className="roommate-pagination-btn">Previous</button>
      <button className="roommate-pagination-btn">1</button>
      <button className="roommate-pagination-btn">2</button>
      <span className="roommate-pagination-dots">. . .</span>
      <button className="roommate-pagination-btn">8</button>
      <button className="roommate-pagination-btn">Next</button>
    </div>
    <div className="roommate-request-section">
      <img className="roommate-request-img" src={require('./Images/44ca9da4c6cfd332afbb096bc02c8cff343ab7f8 (1).jpg')} alt="request" />
      <div className="roommate-request-content">
        <div className="roommate-request-title">Interested in making a new request?</div>
        <div className="roommate-request-desc">
          Let's get you a room mate to live and share house responsibility together.
        </div>
        <button className="roommate-send-btn">Send request</button>
      </div>
    </div>
  </div>
);

export default Roommate;