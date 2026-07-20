import react from "react";
import { useState } from "react";
import { FaLocationDot } from 'react-icons/fa6';
import { Link } from "react-router-dom";

const JobCard = ({job}) => {
  const [showMoreDescription,setShowMoreDescription] = useState(false);
  let description = job.description;
  if(!showMoreDescription) {
    description = job.description.substring(0,120) + ' ...';
  }

  return (
    <div className="bg-white rounded-xl shadow-md relative">
      <div className="p-4">
        <div className="mb-6">
          <div className="text-gray-600 my-2">{job.type}</div>
          <h3 className="text-xl font-bold">
            {job.id} - {job.title}
          </h3>
        </div>

        <div className="mb-5">{description}</div>

        <button onClick={() => setShowMoreDescription((prevState) => !prevState)} className="text-indigo-500 mb-5 hover:text-indigo-600">{showMoreDescription ? 'Less' : 'More'}</button>

        <h3 className="text-indigo-500 mb-2">{job.salary} / Year</h3>

        <div className="border border-gray-100 mb-5"></div>

        <div className="flex flex-col lg:flex-row justify-between mb-4">
          <div className="text-orange-700 mb-3">
            <FaLocationDot className='inline text-lg mb-1 mr-1'/>
            {job.location}
          </div>
          <Link
            to={`/jobs/${job.id}`}
            className="h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
