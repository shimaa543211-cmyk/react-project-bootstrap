import React from "react";

export default function Contact() {
  return (
    <section className="py-5 text-center">
      <div className="container" style={{ maxWidth: "600px" }}>
        <h2 className="text-uppercase fw-bold mb-1" style={{ color: "#2C3E50" }}>
          Contact Section
        </h2>

        <div className="d-flex align-items-center justify-content-center mb-1">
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

        <form className="text-start">
          <div className="mb-1">
            <label className="form-label"></label>
            <input
              type="text"
              className="form-control p-2"
              placeholder="user name"
            />
          </div>

          <div className="mb-1">
            <label className="form-label "></label>
            <input
              type="number"
              className="form-control p-2"
              placeholder="user age"
            />
          </div>

          <div className="mb-1">
            <label className="form-label p-2"></label>
            <input
              type="email"
              className="form-control p-2"
              placeholder="user email"
            />
          </div>

          <div className="mb-1">
            <label className="form-label p-2"></label>
            <input
              type="password"
              className="form-control"
              placeholder="Euser password"
            />
          </div>

          <button
            type="submit"
            className="btn text-white py-2 px-5 mt-3"
            style={{ backgroundColor: "#1ABC9C" }}
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
