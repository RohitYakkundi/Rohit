import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Python Developer (AI Team)</h4>
                <h5>Desible.ai</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed FastAPI backend APIs; designed modular, maintainable
              services consumed by frontend dashboards. Built data ingestion
              pipelines and automated workflows, improving reliability and
              scalability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
