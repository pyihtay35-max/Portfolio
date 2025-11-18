import React from "react";

function Contact() {
  return (
    <section id="contact" className="bg-dark text-light py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Get In Touch</h2>
        <p>Feel free to contact me for collaboration or freelance projects!</p>
        <form className="mx-auto" style={{ maxWidth: "500px" }}>
          <input type="text" className="form-control mb-3" placeholder="Your Name" />
          <input type="email" className="form-control mb-3" placeholder="Your Email" />
          <textarea className="form-control mb-3" rows="4" placeholder="Your Message"></textarea>
          <button className="btn btn-warning w-100">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
