import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditApplication({ applications, setApplications }) {

  const { id } = useParams();
  const navigate = useNavigate();

  const job = applications.find(a => a.id === Number(id));

  const [formData, setFormData] = useState(job || {
    company: "",
    role: "",
    location: "",
    salary: "",
    platform: "",
    status: "Applied",
    appliedDate: "",
    interviewDate: "",
    notes: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedApps = applications.map(app =>
      app.id === Number(id) ? formData : app
    );

    setApplications(updatedApps);

    navigate("/applications");
  };

  if (!job) return <p>Application not found</p>;

  return (
    <div className="form-container">
      <h2>Edit Application</h2>

      <form onSubmit={handleSubmit} className="job-form">

        <input
          name="company"
          placeholder="Company Name *"
          value={formData.company}
          onChange={handleChange}
        />

        <input
          name="role"
          placeholder="Job Role *"
          value={formData.role}
          onChange={handleChange}
        />

        <input
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
        />

        <input
          name="salary"
          placeholder="Salary Range"
          value={formData.salary}
          onChange={handleChange}
        />

        <input
          name="platform"
          placeholder="Application Platform (LinkedIn etc)"
          value={formData.platform}
          onChange={handleChange}
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Offer</option>
        </select>

        <label>Applied Date *</label>
        <input
          type="date"
          name="appliedDate"
          value={formData.appliedDate}
          onChange={handleChange}
        />

        <label>Interview Date</label>
        <input
          type="date"
          name="interviewDate"
          value={formData.interviewDate}
          onChange={handleChange}
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
        />

        <button type="submit">Update</button>

      </form>
    </div>
  );
}

export default EditApplication;