import "./Applications.css";
import { Link } from "react-router-dom";

function Applications({ applications }) {

  const getStatusClass = (status) => {
    return `job-status status-${status.toLowerCase()}`;
  };

  return (
    <div className="applications-container">

      <h2>Applications</h2>

      {applications.length === 0 ? (
        <p className="no-applications">No applications yet</p>
      ) : (

        <div className="jobs-grid">

          {applications.map(job => (
            <div className="job-card" key={job.id}>

              <div className="job-header">
                <h3>{job.company}</h3>
                <span className={getStatusClass(job.status)}>
                  {job.status}
                </span>
              </div>

              <p className="job-role">{job.role}</p>

              <p className="job-location">{job.location}</p>

              <p className="job-salary">
                <strong>Salary:</strong> {job.salary || "N/A"}
              </p>

              <p className="job-interview">
                <strong>Interview Date:</strong> {job.interviewDate || "N/A"}
              </p>

              <div className="job-actions">
                <Link to={`/edit/${job.id}`}>
                  <button className="edit-btn">Edit</button>
                </Link>
              </div>

            </div>
          ))}

        </div>

      )}

    </div>
  );
}

export default Applications;