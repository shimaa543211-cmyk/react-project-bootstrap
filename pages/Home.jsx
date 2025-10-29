import React from 'react';
import avatar from '../assets/avataaars.svg';

export default function Home() {
  return (
    <section className=" text-white text-center py-5" style={{ minHeight: '100vh',  backgroundColor: '#1ABC9C' }}>
      <div className="container d-flex flex-column align-items-center justify-content-center">
        <img src={avatar} alt="avatar" className="rounded-circle mb-4" width="200" />
        <h1 className="fw-bold mb-3">START FRAMEWORK</h1>
        <div className="d-flex align-items-center justify-content-center mb-3">
          <div className="bg-white" style={{ height: '3px', width: '80px', margin: '0 10px' }}></div>
          <i className="fa fa-star"></i>
          <div className="bg-white" style={{ height: '3px', width: '80px', margin: '0 10px' }}></div>
        </div>
        <p className="fs-5">Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </section>
  );
}
