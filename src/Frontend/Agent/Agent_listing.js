import React, { useRef, useState } from "react";
import { CiSearch, CiEdit } from "react-icons/ci";
import { IoIosNotificationsOutline, IoIosAddCircleOutline } from "react-icons/io";
import { FiMessageCircle } from "react-icons/fi";
import "./Agent_listing.css";

const AgentListing = () => {
  const fileInputRef = useRef(null);
  const [images, setImages] = useState([]);

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter(file =>
      file.type.startsWith("image/")
    );
    setImages(prev => [...prev, ...files]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files).filter(file =>
      file.type.startsWith("image/")
    );
    setImages(prev => [...prev, ...files]);
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  return (
  <div className="agent-listing-bg">
    <div className="agent-listing-header">
      <div className="agent-listing-title">Add listing</div>
      <div className="agent-listing-header-actions">
        <div className="agent-listing-searchbar">
          <span className="agent-listing-search-icon">
            <CiSearch size={24} />
          </span>
          <span className="agent-listing-search-text">Search</span>
        </div>
        <div className="agent-listing-header-icons">
          <button className="agent-listing-header-icon">
            <IoIosNotificationsOutline  size={24} />
          </button>
          <button className="agent-listing-header-icon">
            <FiMessageCircle size={24} />
          </button>
        </div>
        <button className="agent-listing-add-listing">
          <span className="agent-listing-add-listing-icon">
            <IoIosAddCircleOutline size={24} />
          </span>
          <span>Add a Listing</span>
        </button>
      </div>
    </div>
    <div className="agent-listing-form-container">
      <div className="agent-listing-form">
        <div className="agent-listing-form-section agent-listing-form-title-custom">
          <label className="agent-listing-form-title-label">Title*</label>
          <div className="agent-listing-form-title-input">
            <span className="agent-listing-form-title-placeholder">
              e.g. A Standard 2 Bedroom Apartment in a secure neighborhood
            </span>
          </div>
        </div>
        <div className="agent-listing-form-section agent-listing-form-row">
          <div>
            <label className="agent-listing-form-row-label">Type*</label>
            <select>
              <option>--select--</option>
            </select>
          </div>
          <div>
            <label className="agent-listing-form-row-label">Bedroom*</label>
            <select>
              <option>--select--</option>
            </select>
          </div>
          <div>
            <label className="agent-listing-form-row-label">Bathroom</label>
            <select>
              <option>--select--</option>
            </select>
          </div>
          <div>
            <label className="agent-listing-form-row-label">Toilet</label>
            <select>
              <option>--select--</option>
            </select>
          </div>
          <div>
            <label className="agent-listing-form-row-label">Size (in Sq.ft)</label>
            <input className="agent-listing-form-input" type="text" placeholder="e.g. 1,200" />
          </div>
        </div>
        </div>
        </div>
        <div className="agent-listing-form-container">
      <div className="agent-listing-form">
        <div className="agent-listing-form-section agent-listing-form-row">
          <div>
            <label className="agent-listing-form-row-label">Institution</label>
            <select>
              <option>--select--</option>
            </select>
          </div>
          <div>
            <label className="agent-listing-form-row-label">Area</label>
            <select>
              <option>--select--</option>
            </select>
          </div>
          <div>
            <label className="agent-listing-form-row-label">State</label>
            <select>
              <option>--select--</option>
            </select>
          </div>
        </div>
        </div>
        </div>
        <div className="agent-listing-form-container">
      <div className="agent-listing-form">
        <div className="agent-listing-form-section agent-listing-form-row">
          <div>
            <label className="agent-listing-form-row-label">Price*</label>
            <input type="text" placeholder="e.g 300000" />
          </div>
          <div>
            <label className="agent-listing-form-row-label">Denomination</label>
            <select>
              <option>Naira</option>
            </select>
          </div>
          <div>
            <label className="agent-listing-form-row-label">Append to</label>
            <select>
              <option>--select--</option>
            </select>
          </div>
        </div>
        </div>
        </div>
        <div className="agent-listing-form-container">
      <div className="agent-listing-form">
        <div className="agent-listing-form-section">
          <label className="agent-listing-form-row-label">Description</label>
          <textarea placeholder="Describe your apartment"></textarea>
        </div>
        <div className="agent-listing-form-section">
          <label className="agent-listing-form-row-label">Video Link (YouTube or Instagram Link)</label>
          <input type="text" placeholder="e.g https://www.youtube.com/watch?v=xxxxxxxxxxt" />
        </div>
        <div className="agent-listing-form-section">
            <label className="agent-listing-form-row-label">Images</label>
            <div
              className="agent-listing-image-upload"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <div className="agent-listing-image-drop">
                <span>Drag and drop your gallery images here</span>
              </div>
              <span>Or</span>
              <button
                className="agent-listing-upload-btn"
                type="button"
                onClick={handleUploadClick}
              >
                Select and Upload
              </button>
              <input
                type="file"
                multiple
                accept="image/*"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
              <div className="agent-listing-image-preview">
                {images.map((file, idx) => (
                  <img
                    key={idx}
                    src={URL.createObjectURL(file)}
                    alt="preview"
                    className="agent-listing-image-thumb"
                  />
                ))}
              </div>
            </div>
          </div>
          <button className="agent-listing-submit-btn alt">Submit</button>
        </div>
        
      </div>
    
  </div>
);
};

export default AgentListing;