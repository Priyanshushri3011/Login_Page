import { useNavigate } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Build Your <span>Future</span> With Us
        </h1>

        <p>
          Learn modern web development, build real projects,
          and grow your career with practical skills.
        </p>

        <div className="hero-buttons">
          <button
            className="btn primary"
            onClick={() => navigate("/signup")}
          >
            Get Started
          </button>

          <button
            className="btn secondary"
            onClick={() => navigate("/signin")}
          >
            Sign In
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
