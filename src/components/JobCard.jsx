function JobCard({ job }) {

  return (
    <div>

      <img
        src={`https://logo.clearbit.com/${job.company}.com`}
        width="40"
      />

      <h3>{job.company}</h3>

      <p>{job.role}</p>

      <p>{job.salary}</p>

      <p>{job.status}</p>

    </div>
  )
}

export default JobCard