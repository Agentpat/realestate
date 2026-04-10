import "./Contact.css";

function Contact() {
  return (
    <div className="contact">
      <div className="contact-container">

        <h1>Contact Us</h1>

        <div className="contact-content">

          {/* LEFT: INFO */}
          <div className="contact-info">
            <h3>Get in Touch</h3>

            <p><strong>Phone:</strong> 403-555-1234</p>
            <p><strong>Email:</strong> travis@tvrealty.cs</p>
            <p><strong>Location:</strong> Medicine Hat, Alberta, Canada</p>

            <p className="contact-note">
              Feel free to reach out for inquiries, property details, or general questions.
            </p>
          </div>

          {/* RIGHT: FORM */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required />

            <button type="submit">Send Message</button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default Contact;