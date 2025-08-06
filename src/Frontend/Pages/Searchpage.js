import React from 'react';
import './Searchpage.css';

const Searchpage = () => (
  <div className="searchpage-root">
    <div className="searchpage-sidebar">
      <div className="sidebar-section advanced-search">
        <div className="sidebar-title">ADVANCED SEARCH</div>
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
      <div className="sidebar-section amenities">
        <div className="sidebar-title">FEATURES & AMENITIES</div>
        <ul className="amenities-list">
          <li>Electricity</li>
          <li>Furnished Bathroom</li>
          <li>Furnished Toilet</li>
          <li>Tiled Floors</li>
          <li>Iron Doors</li>
          <li>High Speed Internet</li>
          <li>Furnished Kitchen</li>
          <li>Laundry Facilities</li>
          <li>Fitness Center</li>
          <li>Nearby Grocery Stores</li>
        </ul>
      </div>
    </div>
    <div className="searchpage-main">
      <div className="searchpage-listings">
        {/* Example Listing Card */}
        {[...Array(6)].map((_, idx) => (
          <div className="listing-card" key={idx}>
            <div className="listing-image">
              <img src={require('./Images/a555f7b7f041b48cd65ba4843d62cca635fc0fa2.jpg')} alt="Listing" />
              <div className="listing-rating">
                {[...Array(5)].map((_, i) => (
                  <span className="star" key={i}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
                    <path d="M8.33333 12.725L13.4833 15.8333L12.1167 9.975L16.6667 6.03333L10.675 5.525L8.33333 0L5.99167 5.525L0 6.03333L4.55 9.975L3.18333 15.8333L8.33333 12.725Z" fill="#FDB239"/>
                    </svg>
                  </span>
                ))}
              </div>
            </div>
            <div className="listing-details">
              <div className="listing-title-row">
                <div className="listing-title">A ROOM SELF CONTAINED</div>
                <span className="listing-fav">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <g clip-path="url(#clip0_30_2006)">
                        <path d="M7.00003 12.45L1.48003 7.45002C-1.51997 4.45002 2.89003 -1.30998 7.00003 3.35002C11.11 -1.30998 15.5 4.47002 12.52 7.45002L7.00003 12.45Z" stroke="#14213D" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                    <defs>
                        <clipPath id="clip0_30_2006">
                        <rect width="14" height="14" fill="white"/>
                        </clipPath>
                    </defs>
                    </svg>
                </span>
              </div>
              <div className="listing-location-row">
                <span className="listing-location-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="16" viewBox="0 0 12 16" fill="none">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M10.5 5.99918C10.5021 6.96339 10.1924 7.90244 9.617 8.67618L6 13.4992L2.383 8.67618C1.95951 8.10402 1.67779 7.43955 1.56099 6.73736C1.44419 6.03517 1.49564 5.31529 1.71111 4.63684C1.92659 3.9584 2.29994 3.34075 2.8005 2.83463C3.30106 2.32852 3.91454 1.94837 4.59057 1.72541C5.26659 1.50246 5.98586 1.44306 6.6893 1.5521C7.39274 1.66114 8.06027 1.9355 8.63708 2.35265C9.21388 2.7698 9.68349 3.31784 10.0073 3.95174C10.3312 4.58565 10.5 5.28734 10.5 5.99918ZM12 5.99918C12 7.33918 11.561 8.57518 10.82 9.57318L6.937 14.7492L6 15.9992L5.062 14.7492L1.18 9.57318C0.614686 8.81061 0.238375 7.92478 0.0819862 6.98849C-0.0744027 6.05219 -0.0064061 5.09216 0.280389 4.18725C0.567185 3.28235 1.06459 2.45841 1.73175 1.78313C2.3989 1.10785 3.21676 0.600495 4.11812 0.302762C5.01948 0.00502887 5.97863 -0.0745892 6.91675 0.0704495C7.85486 0.215488 8.74518 0.581044 9.51455 1.13708C10.2839 1.69312 10.9104 2.42377 11.3424 3.269C11.7745 4.11423 11.9999 5.04992 12 5.99918ZM6 7.99918C6.53043 7.99918 7.03914 7.78847 7.41421 7.41339C7.78929 7.03832 8 6.52961 8 5.99918C8 5.46875 7.78929 4.96004 7.41421 4.58496C7.03914 4.20989 6.53043 3.99918 6 3.99918C5.46957 3.99918 4.96086 4.20989 4.58579 4.58496C4.21071 4.96004 4 5.46875 4 5.99918C4 6.52961 4.21071 7.03832 4.58579 7.41339C4.96086 7.78847 5.46957 7.99918 6 7.99918Z" fill="#0A111F"/>
                    </svg>
                </span>
                <span className="listing-location">MORO PHASE 2, YABA, LAGOS</span>
              </div>
              <div className="listing-info-row">
                <span className="listing-location-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="10" viewBox="0 0 14 10" fill="none">
                    <path d="M12.6667 4.18665V2.33331C12.6667 1.23331 11.7667 0.333313 10.6667 0.333313H8C7.48667 0.333313 7.02 0.533313 6.66667 0.853313C6.31333 0.533313 5.84667 0.333313 5.33333 0.333313H2.66667C1.56667 0.333313 0.666667 1.23331 0.666667 2.33331V4.18665C0.26 4.55331 0 5.07998 0 5.66665V8.99998C0 9.36665 0.3 9.66665 0.666667 9.66665C1.03333 9.66665 1.33333 9.36665 1.33333 8.99998V8.33331H12V8.99998C12 9.36665 12.3 9.66665 12.6667 9.66665C13.0333 9.66665 13.3333 9.36665 13.3333 8.99998V5.66665C13.3333 5.07998 13.0733 4.55331 12.6667 4.18665ZM8 1.66665H10.6667C11.0333 1.66665 11.3333 1.96665 11.3333 2.33331V3.66665H7.33333V2.33331C7.33333 1.96665 7.63333 1.66665 8 1.66665ZM2 2.33331C2 1.96665 2.3 1.66665 2.66667 1.66665H5.33333C5.7 1.66665 6 1.96665 6 2.33331V3.66665H2V2.33331ZM1.33333 6.99998V5.66665C1.33333 5.29998 1.63333 4.99998 2 4.99998H11.3333C11.7 4.99998 12 5.29998 12 5.66665V6.99998H1.33333Z" fill="#0A111F"/>
                    </svg>
                </span>
                <span className="listing-info">1 bed</span>
                <span className="listing-location-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M12.9997 8V8.66667C12.9997 9.94 12.2863 11.0467 11.233 11.6067L11.6663 13.3333H10.333L9.99967 12H3.99967L3.66634 13.3333H2.33301L2.76634 11.6067C2.23246 11.3235 1.78588 10.9001 1.4746 10.3821C1.16333 9.86407 0.999132 9.27101 0.999674 8.66667V8H0.333008V6.66667H12.333V2C12.333 1.82319 12.2628 1.65362 12.1377 1.5286C12.0127 1.40357 11.8432 1.33333 11.6663 1.33333C11.333 1.33333 11.0797 1.56 10.9997 1.86C11.4197 2.22 11.6663 2.75333 11.6663 3.33333H7.66634C7.66634 2.8029 7.87705 2.29419 8.25213 1.91912C8.6272 1.54405 9.13591 1.33333 9.66634 1.33333H9.77967C10.053 0.56 10.793 0 11.6663 0C12.1968 0 12.7055 0.210714 13.0806 0.585786C13.4556 0.960859 13.6663 1.46957 13.6663 2V8H12.9997ZM11.6663 8H2.33301V8.66667C2.33301 9.1971 2.54372 9.70581 2.91879 10.0809C3.29387 10.456 3.80257 10.6667 4.33301 10.6667H9.66634C10.1968 10.6667 10.7055 10.456 11.0806 10.0809C11.4556 9.70581 11.6663 9.1971 11.6663 8.66667V8Z" fill="#0A111F"/>
                    </svg>
                </span>
                <span className="listing-info">1 Bathroom</span>
                <span className="listing-location-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="14" viewBox="0 0 13 14" fill="none">
                    <path d="M4.66699 13.3333H10.0003V11.6667C11.607 10.58 12.667 8.74667 12.667 6.66667V1.33333C12.667 0.979711 12.5265 0.640573 12.2765 0.390524C12.0264 0.140476 11.6873 0 11.3337 0H8.66699C8.31337 0 7.97423 0.140476 7.72418 0.390524C7.47413 0.640573 7.33366 0.979711 7.33366 1.33333V6.66667H0.666992C0.666992 8.72667 2.00033 10.6667 4.66699 11.6667V13.3333ZM2.19366 8H11.1403C10.9531 8.62747 10.6361 9.20863 10.2101 9.70589C9.78403 10.2031 9.25833 10.6054 8.66699 10.8867V12H6.00033V10.8867C4.66699 10.6667 2.57366 9.27333 2.19366 8ZM8.66699 1.33333H11.3337V6.66667H8.66699V1.33333ZM9.33366 2V4H10.667V2H9.33366Z" fill="#0A111F"/>
                    </svg>
                </span>
                <span className="listing-info">1 Toilet</span>
                <span className="listing-location-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M0.666992 0.333374H7.33366V7.00004H14.0003V13.6667H0.666992V0.333374ZM2.00033 1.66671V3.33337H3.33633V4.66671H2.00033V6.33337H3.33633V7.66671H2.00033V9.33337H3.33633V10.6667H2.00033V12.3334H3.66699V11.022H5.00033V12.3334H6.66699V11.022H8.00033V12.3334H9.66699V11.022H11.0003V12.3334H12.667V8.33337H6.00033V1.66671H2.00033Z" fill="#0A111F"/>
                    </svg>
                </span>
                <span className="listing-info">1200sqft</span>
              </div>
              <div className="listing-reviews">
                <span className="listing-reviews-count">150+ </span>
                <span className="listing-reviews-label">Reviews</span>
              </div>
              <div className="listing-price-row">
                <span className="listing-price-currency">N</span>
                <span className="listing-price">250,000/</span>
                <span className="listing-price-period">YEAR</span>
              </div>
            </div>
            <button className="listing-more-btn">More details</button>
          </div>
        ))}
      </div>
      <div className="searchpage-pagination">
        <button className="pagination-btn">Previous</button>
        <button className="pagination-btn">1</button>
        <button className="pagination-btn">2</button>
        <span className="pagination-dots">. . .</span>
        <button className="pagination-btn">8</button>
        <button className="pagination-btn">Next</button>
      </div>
    </div>
  </div>
);

export default Searchpage;