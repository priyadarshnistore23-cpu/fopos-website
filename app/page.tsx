"use client";

import { useState } from "react";

const loanTypes = [
  "Personal Loan",
  "Business Loan",
  "Home Loan",
  "Vehicle Loan",
];

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#" aria-label="FOPOS home">
          <span className="brand-mark">F</span>
          <span>FOPOS</span>
        </a>
        <a className="nav-link" href="#apply">Check eligibility</a>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Funding made simpler</p>
          <h1>One place. One solution. <span>The right funding.</span></h1>
          <p className="intro">
            Compare loan options, understand your eligibility, and connect with
            a funding expert in one simple step.
          </p>
          <div className="actions">
            <a className="button primary" href="#apply">Get started</a>
            <a className="button secondary" href="#loans">Explore loans</a>
          </div>
        </div>

        <aside className="form-card" id="apply" aria-labelledby="form-title">
          {submitted ? (
            <div className="success" role="status">
              <div className="success-icon">✓</div>
              <h2>Request received</h2>
              <p>A funding expert will contact you shortly.</p>
              <button className="button secondary" type="button" onClick={() => setSubmitted(false)}>
                Submit another request
              </button>
            </div>
          ) : (
            <>
              <p className="eyebrow">Quick inquiry</p>
              <h2 id="form-title">Find the right loan</h2>
              <form onSubmit={handleSubmit}>
                <label>
                  Full name
                  <input name="name" type="text" placeholder="Enter your name" required />
                </label>
                <label>
                  Mobile number
                  <input name="phone" type="tel" placeholder="Enter mobile number" required />
                </label>
                <label>
                  Loan requirement
                  <select name="loanType" defaultValue="" required>
                    <option value="" disabled>Select loan type</option>
                    {loanTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </label>
                <button className="button primary" type="submit">Check eligibility</button>
              </form>
              <p className="privacy">Your information is kept secure and confidential.</p>
            </>
          )}
        </aside>
      </section>

      <section className="loans" id="loans">
        <p className="eyebrow">Solutions for every goal</p>
        <h2>Funding options</h2>
        <div className="loan-grid">
          {loanTypes.map((type, index) => (
            <article className="loan-card" key={type}>
              <span className="loan-number">0{index + 1}</span>
              <h3>{type}</h3>
              <p>
                {index === 0 && "Flexible options for planned and everyday expenses."}
                {index === 1 && "Capital that helps your business grow with confidence."}
                {index === 2 && "A clear path to owning the home you have in mind."}
                {index === 3 && "Simple financing for cars and commercial vehicles."}
              </p>
              <a href="#apply">View options <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
