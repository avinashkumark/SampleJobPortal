import react from "react";
// import jobs from "../../assets/jobs.json";
import JobCard from "../jobcard/JobCard";
import { useState, useEffect } from "react";
import Spinner from "../spinner/Spinner";

const Joblistings = ({ isHome = false }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const dataUrl = isHome
        ? "/api/jobs?_page=1&_per_page=3"
        : "/api/jobs";
      try {
        const res = await fetch(dataUrl);
        const data = await res.json();
        setJobs(isHome ? data.data : data);
      } catch (error) {
        console.log("Something went wrong", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  },[]);

  // console.log("json data: " + jobs.toString);
  //const recentJobs1 = isHome ? jobs.splice(0, 3) : jobs;

  return (
    <section className="bg-blue-50 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          Browse Jobs
        </h2>

        {loading ? (
          <Spinner loading={loading} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Joblistings;
