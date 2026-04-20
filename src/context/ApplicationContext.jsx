import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {

  const [applications, setApplications] = useState([]);

  // ADD JOB
  const addApplication = (job) => {
    setApplications((prev) => [...prev, job]);
    toast.success("Job added successfully 🚀");
  };

  // DELETE JOB
  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((job) => job.id !== id));
    toast.info("Job deleted");
  };

  // UPDATE JOB
  const updateApplication = (updatedJob) => {
    setApplications((prev) =>
      prev.map((job) =>
        job.id === updatedJob.id ? updatedJob : job
      )
    );

    toast.success("Application updated");
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        addApplication,
        deleteApplication,
        updateApplication
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};