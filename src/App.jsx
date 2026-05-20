import { useState } from "react";
import "./App.css";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const defaultImage = "https://m.media-amazon.com/images/M/MV5BNDc3ZTk5YzktZmU0MC00NWRmLThlNmMtZjJkNGUxOGNkM2M0XkEyXkFqcGc@._V1_.jpg";
  
  const [data, setData] = useState({
    name: "Nathan",
    role: "Software Engineer",
    email: "nathan@email.com",
    phone: "+91 734-567-8900",
    location: "New Delhi, India",
    skills: "React, JavaScript, Node.js",
  });

  const [form, setForm] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
  });

  const [errors, setErrors] = useState({});

  // Write Your JavaScript Code Here

  const handleChange = (e) => {
    
  }

  // Email validation
  const isValidEmail = (email) => {
    
  };

  
  const handleSubmit = (e) => {
    
  };

  return (
    <div className="container">
      <div className="card">
      <h3 style={{fontFamily:"Roboto", fontSize:"25px"}}>JOB APPLICANT SUMMARY</h3>
      <img src={defaultImage} alt="profile" style={{marginTop: "20px", marginBottom: "15px"}}/>
      <p style={{fontSize:"18px" , fontWeight:"bold" }}>{data.name}</p>
      <p style={{fontSize:"15px", marginTop:"5px", color:"#666"}}>{data.role}</p>
      <p style={{fontSize:"14px", marginTop:"10px"}}>Email: {data.email}</p>
      <p style={{fontSize:"14px", marginTop:"5px"}}>Phone: {data.phone}</p>
      <p style={{fontSize:"14px", marginTop:"5px"}}> Location: {data.location}</p>
      <p style={{fontSize:"14px", marginTop:"5px"}}>Skills: {data.skills}</p>

      <button className="btn" >
        Add Applicant
      </button>

      </div>
       
      {/* MODAL */}
      {showModal && (
        <div className="modal">
          <div className="modal-content2">
          <form onSubmit={handleSubmit} className="modal-content">
            <h3 style={{fontSize:"25px"}}>Add New Applicant</h3>
          
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            <span>{errors.name}</span>

            <input
              type="text"
              placeholder="Position/Role"
              name="role"
              value={form.role}
              onChange={handleChange}
            />
            <span>{errors.role}</span>

            <input
              type="email"
              placeholder="Email Address"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
            <span>{errors.email}</span>

            <input
              type="tel"
              placeholder="Phone Number"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
            <span>{errors.phone}</span>

            <input
              type="text"
              placeholder="Location"
              name="location"
              value={form.location}
              onChange={handleChange}
            />
            <span>{errors.location}</span>

            <input
              type="text"
              placeholder="Skills (comma separated)"
              name="skills"
              value={form.skills}
              onChange={handleChange}
            />
            <span>{errors.skills}</span>

            <div className="actions">
              <button type="submit">Submit</button>
              <button type="button">
                Cancel
              </button>
             

            </div>
          </form>
          </div>
        </div>
      )}
    </div>
  );
}