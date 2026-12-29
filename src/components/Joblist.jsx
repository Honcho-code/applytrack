import React from "react";

const Joblist = ({ application }) => {
    const statusStyles={applied:"bg-purple-100 text-purple-700",interview:"bg-yellow-100 text-yellow-700",rejected:"bg-red-100 text-red-700",successful:"bg-green-100 text-green-700"}
  return (
    <div className="w-full md:border-l border-gray-100 md:pl-4">
      <h1 className="text-xl font-medium">All job Application</h1>
      <div className="flex flex-col gap-4">
        {application.map((job) => (
          <div key={job.id} className="bg-white rounded-2xl p-4 shadow flex justify-between">
            <div>
              <h3 className="font-bold">{job.company}</h3>
              <p>{job.role}</p>
              <p className="text-sm text-gray-500">{job.date}</p>
              {job.link && <a href={job.link} target="_blank" rel="noreferrer" className="text-sm text-blue-600 underline">View job</a>}
            </div>
            <span className={`h-fit px-3 py-1 rounded-full text-sm capitalize ${statusStyles[job.status]}`}>{job.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Joblist;
