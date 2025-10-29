import React, { useState } from "react";
import img1 from "../assets/poert1.png";
import img2 from "../assets/port2.png";
import img3 from "../assets/port3.png";
import img4 from "../assets/poert1.png";
import img5 from "../assets/port2.png";
import img6 from "../assets/port3.png";

export default function Portfolio() {
  const images = [img1, img2, img3, img4, img5, img6];
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section className="py-5 text-center">
      <div className="container">
        <h2 className="text-uppercase fw-bold mb-3" style={{ color: "#2C3E50" }}>
          Portfolio
        </h2>

        <div className="d-flex align-items-center justify-content-center mb-4">
          <div
            className="bg-dark"
            style={{ height: "3px", width: "80px", margin: "0 10px" }}
          ></div>
          <i className="fa fa-star" style={{ color: "#2C3E50" }}></i>
          <div
            className="bg-dark"
            style={{ height: "3px", width: "80px", margin: "0 10px" }}
          ></div>
        </div>

        <div className="row g-4">
          {images.map((src, i) => (
            <div key={i} className="col-md-4">
              <div
                className=" overflow-hidden rounded-3 portfolio-item"
                style={{ cursor: "pointer" }}
                onClick={() => setSelectedImg(src)}
              >
                <img src={src} alt={`portfolio-${i}`} className="w-100 rounded-3" />
                <div className="overlay top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
                  <i className="fa fa-plus fa-4x text-white"></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedImg && (
          <div
            className="fullscreen-overlay position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              zIndex: 1050,
            }}
            onClick={() => setSelectedImg(null)}
          >
            <img
              src={selectedImg}
              alt="Selected"
              className="w-50 rounded-3 shadow-lg"
            />
          </div>
        )}
      </div>
    </section>
  );
}
