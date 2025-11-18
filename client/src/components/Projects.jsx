import React from "react";

function Projects() {
  const projects = [
    { title: "Portfolio Website", desc: "React + Bootstrap design with responsive layout." },
    { title: "CRUD System", desc: "MERN full-stack application with MongoDB backend." },
    { title: "C# .NET App", desc: "Desktop app built with WPF & SQL Server." },
  ];

  return (
    <section id="projects" className="container py-5">
      <h2 className="text-center fw-bold mb-4">Projects</h2>
      <div className="row">
        {projects.map((proj, i) => (
          <div key={i} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body text-center">
                <h5 className="card-title">{proj.title}</h5>
                <p className="card-text">{proj.desc}</p>
                <a href="#" className="btn btn-outline-dark btn-sm">View More</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
