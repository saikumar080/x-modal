import  { useState } from "react";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    dob: "",
    phone: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

   if(formData.email.trim() && !formData.email.includes("@")){
    alert("Invalid email.Please check your email address.")
   }
   if(formData.phone.trim() && !/^\d{10}$/.test(formData.phone)){
    alert("Invalid phone number. Please enter a 10-digit phone number.");
    return;
   }
    if (formData.dob) {
    const today = new Date();
    const selectedDate = new Date(formData.dob + "T00:00:00");

    if (selectedDate > today) {
      alert("Invalid date of birth");
      return;
    }
  }
    if (!formData.username.trim()) {
      alert("Please fill out the Username field.");
      return;
    }

    if (!formData.email.trim()) {
      alert("Please fill out the Email field.");
      return;
    }

    if (!formData.dob) {
      alert("Please fill out the Date of Birth field.");
      return;
    }

    if (!formData.phone.trim()) {
      alert("Please fill out the Phone Number field.");
      return;
    }

    // 2. Validate email
    if (!formData.email.includes("@")) {
      alert("Invalid email. Please check your email address.");
      return;
    }

    // 3. Validate phone number
    if (!/^\d{10}$/.test(formData.phone)) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return;
    }

    // 4. Validate date of birth
    const today = new Date();
    const selectedDate = new Date(formData.dob + "T00:00:00");

    if (selectedDate > today) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return;
    }

    // 5. Successful submission
    setFormData({
      username: "",
      email: "",
      dob: "",
      phone: ""
    });

    setIsOpen(false);
  };

  // Close modal when clicking outside
  const handleOutsideClick = (e) => {
    if (e.target === e.currentTarget) {
      setIsOpen(false);
    }
  };

  return (
    <div className="app">

      <h1>User Details Modal</h1>

      {/* Open Form Button */}
      <button onClick={() => setIsOpen(true)}>
        Open Form
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="modal" onClick={handleOutsideClick}>

          <div className="modal-content">

            <h2>Registration Form</h2>

            <form onSubmit={handleSubmit}>

              {/* Username */}
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter Username"
              />

              {/* Email */}
              <label htmlFor="email">Email</label>
              <input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email"
              />

              {/* Date of Birth */}
              <label htmlFor="dob">Date of Birth</label>
              <input
                type="date"
                id="dob"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
              />

              {/* Phone Number */}
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter Phone Number"
              />

              {/* Submit Button */}
              <button type="submit" className="submit-button">
                Submit
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default App;
