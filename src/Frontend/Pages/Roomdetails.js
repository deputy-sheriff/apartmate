import React from 'react';
import './Roomdetails.css';

const Roomdetails = () => (
  <div className="roomdetails-root">
    <div className="roomdetails-sidebar">
      <div className="sidebar-section advanced-search">
        <div className="sidebar-title">Advanced Search</div>
        <form className="advanced-search-form">
          <div className="form-row">
            <select className="form-select">
                <option>Offer Type</option>
                <option>Per Room</option>
                <option>Per Year</option>
                <option>Per Semester</option>
            </select>
            <select className="form-select">
                <option>Hostel Type</option>
                <option>One Bedroom</option>
                <option>Two Bedroom</option>
                <option>Three Bedroom</option>
            </select>
          </div>
          <div className="form-row">
            <select className="form-select" placeholder="Enter University" >
                <option>LASU</option>
                <option>UNILAG</option>
                <option>UI</option>
                <option>OAU</option>
                <option>UNILORIN</option>
            </select>
            <input className="form-input" placeholder="State" />
          </div>
          <div className="form-row">
            <input className="form-input" placeholder="City" />
            <input className="form-input" placeholder="Preferred School Area" />
          </div>
          <div className="form-row">
            <input className="form-input" placeholder="Map" />
            <input className="form-input" placeholder="Shared" />
          </div>
          <div className="form-row">
            <input className="form-input" placeholder="Min. Price" />
            <input className="form-input" placeholder="Max. Price" />
          </div>
          <div className="form-row">
            <input className="form-input" placeholder="Furnishing" />
            <input className="form-input" placeholder="Other" />
          </div>
          <button className="form-search-btn">
             <span className="listing-location-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M16.6 18L10.3 11.7C9.8 12.1 9.225 12.4167 8.575 12.65C7.925 12.8833 7.23333 13 6.5 13C4.68333 13 3.146 12.3707 1.888 11.112C0.63 9.85333 0.000666667 8.316 0 6.5C0 4.68333 0.629333 3.146 1.888 1.888C3.14667 0.63 4.684 0.000666667 6.5 0C8.31667 0 9.854 0.629333 11.112 1.888C12.37 3.14667 12.9993 4.684 13 6.5C13 7.23333 12.8833 7.925 12.65 8.575C12.4167 9.225 12.1 9.8 11.7 10.3L18 16.6L16.6 18ZM6.5 11C7.75 11 8.81267 10.5623 9.688 9.687C10.5633 8.81167 11.0007 7.74933 11 6.5C11 5.25 10.5623 4.18733 9.687 3.312C8.81167 2.43667 7.74933 1.99933 6.5 2C5.25 2 4.18733 2.43767 3.312 3.313C2.43667 4.18833 1.99933 5.25067 2 6.5C2 7.75 2.43767 8.81267 3.313 9.688C4.18833 10.5633 5.25067 11.0007 6.5 11Z" fill="#FBFFFE"/>
            </svg>
            </span>
            SEARCH
            </button>
        </form>
      </div>
      <div className="sidebar-section contact-us">
        <div className="sidebar-title">Contact Us</div>
        <div className="contact-details">
          <div>123 Student Avenue, Lagos, Nigeria</div>
          <div>+234 (0) 123 456 789</div>
          <div>info@apartmate.com</div>
        </div>
      </div>
    </div>
    <div className="roomdetails-main">
      <div className="roomdetails-header">
        <div className="roomdetails-title-row">
        <div className="roomdetails-title">
          A ROOM SELF CONTAINED </div>
          <div className="roomdetails-rating">
          {[...Array(5)].map((_, i) => (
            <span className="star" key={i}>
               <svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
                    <path d="M8.33333 12.725L13.4833 15.8333L12.1167 9.975L16.6667 6.03333L10.675 5.525L8.33333 0L5.99167 5.525L0 6.03333L4.55 9.975L3.18333 15.8333L8.33333 12.725Z" fill="#FDB239"/>
                    </svg>
            </span>
          ))}
        </div>
        
        </div>
        <div className="roomdetails-price">
          <span className="price-currency">N</span>
          <span className="price-amount">250,000/</span>
          <span className="price-period">YEAR</span>
        </div>
        <div className="roomdetails-location">
          <span className="location-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="16" viewBox="0 0 12 16" fill="none">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M10.5 5.99918C10.5021 6.96339 10.1924 7.90244 9.617 8.67618L6 13.4992L2.383 8.67618C1.95951 8.10402 1.67779 7.43955 1.56099 6.73736C1.44419 6.03517 1.49564 5.31529 1.71111 4.63684C1.92659 3.9584 2.29994 3.34075 2.8005 2.83463C3.30106 2.32852 3.91454 1.94837 4.59057 1.72541C5.26659 1.50246 5.98586 1.44306 6.6893 1.5521C7.39274 1.66114 8.06027 1.9355 8.63708 2.35265C9.21388 2.7698 9.68349 3.31784 10.0073 3.95174C10.3312 4.58565 10.5 5.28734 10.5 5.99918ZM12 5.99918C12 7.33918 11.561 8.57518 10.82 9.57318L6.937 14.7492L6 15.9992L5.062 14.7492L1.18 9.57318C0.614686 8.81061 0.238375 7.92478 0.0819862 6.98849C-0.0744027 6.05219 -0.0064061 5.09216 0.280389 4.18725C0.567185 3.28235 1.06459 2.45841 1.73175 1.78313C2.3989 1.10785 3.21676 0.600495 4.11812 0.302762C5.01948 0.00502887 5.97863 -0.0745892 6.91675 0.0704495C7.85486 0.215488 8.74518 0.581044 9.51455 1.13708C10.2839 1.69312 10.9104 2.42377 11.3424 3.269C11.7745 4.11423 11.9999 5.04992 12 5.99918ZM6 7.99918C6.53043 7.99918 7.03914 7.78847 7.41421 7.41339C7.78929 7.03832 8 6.52961 8 5.99918C8 5.46875 7.78929 4.96004 7.41421 4.58496C7.03914 4.20989 6.53043 3.99918 6 3.99918C5.46957 3.99918 4.96086 4.20989 4.58579 4.58496C4.21071 4.96004 4 5.46875 4 5.99918C4 6.52961 4.21071 7.03832 4.58579 7.41339C4.96086 7.78847 5.46957 7.99918 6 7.99918Z" fill="#0A111F"/>
                    </svg>
          </span>
          <span>MORO PHASE 2, YABA, LAGOS</span>
        </div>
        <div className="roomdetails-rating">
          <span className="roomdetails-reviews">150+ Reviews</span>
        </div>
        
        <button className="book-btn">Book Now</button>
      </div>
      <div className="roomdetails-gallery">
        <div className="main-image">
          <img src={require('./Images/a555f7b7f041b48cd65ba4843d62cca635fc0fa2.jpg')} alt="Main" />
        </div>
        <div className="side-images">
          <img src={require('./Images/0ab5c5e64154f3a92a68c37c455fcd76e1d6a135.jpg')} alt="Side 1" />
          <img src={require('./Images/28a372d0f264ca7856ba53332841de0cb506db2e.jpg')} alt="Side 2" />
        </div>
        <div className="side-images">
          <img src={require('./Images/bde9b0ef6f8410ad59f78e8a73b98feb4ecb7695.jpg')} alt="Side 3" />
          <img src={require('./Images/7ec0aa732894b1c49f9a6d9f5888a41267141814.jpg')} alt="Side 4" />
        </div>
      </div>
      <div className='straight-line'></div>
      <div className="roomdetails-section">
        <div className="section-front">Overview</div>
        <div className="section-content">
          Our self-contained apartment is designed with students in mind, offering a comfortable and convenient place to call home during your college years. Located just minutes away from University of Lagos, our apartment ensures you can focus on your studies while enjoying a vibrant, independent lifestyle.
        </div>
        <div className="section-content">Why Choose Our Apartment:</div>
        <div className="section-content">
          <ul>
            <li>Student Community: Connect with fellow students in a friendly and supportive environment.</li>
            <li>Independence: Experience the freedom of off-campus living while maintaining a focus on your academic goals.</li>
            <li>Convenience: Grocery stores, dining options, and public transport are within walking distance, making your daily life more manageable.</li>
          </ul>
        </div>
      </div>
      
      
        
      
      <div className='straight-line'></div>
      <div className="roomdetails-section">
        <div className="section-front">Amenities</div>
        <ul className="section-content">
          <li>Fully Furnished</li>
          <li>High-Speed Internet</li>
          <li>Study Space</li>
          <li>Community Events</li>
          <li>Utilities [Electricity, Water]</li>
          <li>Kitchen</li>
        </ul>
      </div>
      <div className='straight-line'></div>
      <div className="roomdetails-section">
        <div className="section-front">Reviews</div>
        <div className="reviews-list">
          <div className="review-row">
      <div className="review-details">
        <div className="review-author">Adeyemi Olatunji</div>
        <div className="review-text">
          My stay at this self-contained apartment was fantastic. The place was clean, comfortable, and well-equipped with everything I needed.
        </div>
      </div>
      <div className="review-rating-row">
        <div className="review-score">4.5</div>
        <div className="review-stars">
          {[...Array(5)].map((_, i) => (
            <span className="star" key={i}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 17 16" fill="none">
                <path d="M8.33333 12.725L13.4833 15.8333L12.1167 9.975L16.6667 6.03333L10.675 5.525L8.33333 0L5.99167 5.525L0 6.03333L4.55 9.975L3.18333 15.8333L8.33333 12.725Z" fill="#FCB239"/>
              </svg>
            </span>
          ))}
        </div>
      </div>
    </div>
    <div className="review-row">
      <div className="review-details">
        <div className="review-author">Banjo Olajumoke</div>
        <div className="review-text">
          As a student, I found this self-contained apartment to be perfect for my needs. The in-unit study area allowed me to focus on my studies, and the high-speed Wi-Fi never let me down during online classes.
        </div>
      </div>
      <div className="review-rating-row">
        <div className="review-score">4.5</div>
        <div className="review-stars">
          {[...Array(5)].map((_, i) => (
            <span className="star" key={i}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 17 16" fill="none">
                <path d="M8.33333 12.725L13.4833 15.8333L12.1167 9.975L16.6667 6.03333L10.675 5.525L8.33333 0L5.99167 5.525L0 6.03333L4.55 9.975L3.18333 15.8333L8.33333 12.725Z" fill="#FCB239"/>
              </svg>
            </span>
          ))}
        </div>
      </div>
    </div>
    <div className="review-row">
      <div className="review-details">
        <div className="review-author">Adeyemi Olatunji</div>
        <div className="review-text">
          My stay at this self-contained apartment was fantastic. The place was clean, comfortable, and well-equipped with everything I needed.
        </div>
      </div>
      <div className="review-rating-row">
        <div className="review-score">4.5</div>
        <div className="review-stars">
          {[...Array(5)].map((_, i) => (
            <span className="star" key={i}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 17 16" fill="none">
                <path d="M8.33333 12.725L13.4833 15.8333L12.1167 9.975L16.6667 6.03333L10.675 5.525L8.33333 0L5.99167 5.525L0 6.03333L4.55 9.975L3.18333 15.8333L8.33333 12.725Z" fill="#FCB239"/>
              </svg>
            </span>
          ))}
        </div>
      </div>
    </div>
    <div className="review-row">
      <div className="review-details">
        <div className="review-author">Adeyemi Olatunji</div>
        <div className="review-text">
          My stay at this self-contained apartment was fantastic. The place was clean, comfortable, and well-equipped with everything I needed.
        </div>
      </div>
      <div className="review-rating-row">
        <div className="review-score">4.5</div>
        <div className="review-stars">
          {[...Array(5)].map((_, i) => (
            <span className="star" key={i}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 17 16" fill="none">
                <path d="M8.33333 12.725L13.4833 15.8333L12.1167 9.975L16.6667 6.03333L10.675 5.525L8.33333 0L5.99167 5.525L0 6.03333L4.55 9.975L3.18333 15.8333L8.33333 12.725Z" fill="#FCB239"/>
              </svg>
            </span>
          ))}
        </div>
      </div>
    </div>
    {/* Add more reviews as needed */}
  </div>
</div>
      <button className="see-more-btn">See More</button>
    </div>
  </div>
);

export default Roomdetails;