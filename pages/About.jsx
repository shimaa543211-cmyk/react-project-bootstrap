import React from 'react';

export default function About() {
  return (
  <section className=" text-white text-center py-5 " style={{ minHeight: '100vh',  backgroundColor: '#1ABC9C' }}>
      <div className="container d-flex flex-column align-items-center justify-content-center mt-5 p-5">
        <h1 className="fw-bold mb-3 text-uppercase p-1">about component</h1>
        <div className="d-flex align-items-center justify-content-center mb-3">
          <div className="bg-white" style={{ height: '3px', width: '80px', margin: '0 10px' }}></div>
          <i className="fa fa-star"></i>
          <div className="bg-white" style={{ height: '3px', width: '80px', margin: '0 10px' }}></div>
        </div>
        <div className="container d-flex  align-items-center justify-content-center">
                  <div>
          Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
        </div>
        <div>
          Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
        </div>
        </div>
        
        </div>
      
  </section>
  );
}
