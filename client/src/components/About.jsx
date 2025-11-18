import React from "react";

function About() {
  return (
    <section id="about" className="container py-5">
      <h2 className="text-center mb-4 fw-bold">About Me</h2>
      <div className="row align-items-center">
        <div className="col-md-6">
          <img
            src="pyihtay.jpg"
            alt="About"
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-md-6">
          <p className="lead">
            I'm a passionate developer who enjoys creating responsive and dynamic web applications.
            I have experience in front-end and back-end technologies, and I love learning new tools.
          </p>
          <p>My goal is to build impactful digital solutions and contribute to innovative projects.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
