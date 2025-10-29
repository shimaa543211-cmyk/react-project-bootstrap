import React from 'react';

export default function Footer() {
  return (
    <>
      <footer className="bg-dark text-white text-center py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">
              <h5 className="fw-bold text-uppercase">Location</h5>
              <p>2215 John Daniel Drive<br />Clark, MO 65243</p>
            </div>
            <div className="col-md-4 mb-4">
              <h5 className="fw-bold text-uppercase">Around the Web</h5>
              <div className="d-flex justify-content-center gap-3">
                <a href="#" className="btn btn-outline-light btn-sm rounded-circle"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="btn btn-outline-light btn-sm rounded-circle"><i className="fab fa-twitter"></i></a>
                <a href="#" className="btn btn-outline-light btn-sm rounded-circle"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" className="btn btn-outline-light btn-sm rounded-circle"><i className="fas fa-globe"></i></a>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <h5 className="fw-bold text-uppercase">About Freelancer</h5>
              <p>Freelance is a free to use, licensed Bootstrap theme created by Route.</p>
            </div>
          </div>
        </div>
      </footer>
      <div className="bg-black text-white text-center py-3">
        <small>Copyright © Your Website 2021</small>
      </div>
    </>
  );
}
