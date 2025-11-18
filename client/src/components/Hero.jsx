import React from "react";

function Hero() {
  return (
    <section id="home" className="bg-dark text-light text-center py-5">
      <div className="container">
        <h1 className="display-4 fw-bold">Hi, I'm <span className="text-warning">Pyi Htay</span></h1>
        <p className="lead mb-4">Junior Developer | C# & .NET | MERN Stack Learner</p>
        <a href="#projects" className="btn btn-warning btn-lg px-4">View My Work</a>
      </div>
    </section>
  );
}

export default Hero;
