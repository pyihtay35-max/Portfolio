import React from "react";

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "C#", ".NET", "MongoDB"];
  return (
    <section id="skills" className="bg-light py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">My Skills</h2>
        <div className="row justify-content-center">
          {skills.map((skill, i) => (
            <div key={i} className="col-6 col-md-3 mb-3">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h5>{skill}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
