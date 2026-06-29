import React from "react";

function Contact() {
  return (
    <div className="contact-container">

      <h1>📞 Contact Us</h1>

      <p className="contact-text">
        Have any questions or suggestions? Feel free to contact us.
      </p>

      <div className="contact-card">

        <h3>Student Management System</h3>

        <p><strong>Name:</strong> Kavya</p>

        <p><strong>Email:</strong> kavya@example.com</p>

        <p><strong>Phone:</strong> +91 9876543210</p>

        <p><strong>Address:</strong> Hyderabad, Telangana, India</p>

      </div>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Enter Your Name"
        />

        <input
          type="email"
          placeholder="Enter Your Email"
        />

        <textarea
          rows="5"
          placeholder="Enter Your Message"
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

    </div>
  );
}

export default Contact;