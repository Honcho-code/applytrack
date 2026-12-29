import { BadgeCheck, BriefcaseBusiness, Calendar, Link, UserRound } from "lucide-react";
import React from "react";

const FormCard = ({
  handleAddJob,
  setCompany,
  setRole,
  setStatus,
  setDate,
  setLink,
  company,
  role,
  status,
  date,
  link,
}) => {
  return (
    <div className="">
      <h1 className="text-xl font-medium ">Add new job Application</h1>
      <form className="mt-5">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <label htmlFor="company">Company Name</label>
            <div className="flex gap-3 items-center w-full bg-gray-50 border border-gray-200 rounded px-2 py-3 md:py-2">
              <BriefcaseBusiness size={20} className="text-sm text-gray-400" />
              <input
                type="text"
                value={company}
                name="company"
                onChange={(e) => setCompany(e.target.value)}
                className="outline-none w-full h-full"
                placeholder="Enter company name"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="role">Role</label>
            <div className="flex gap-3 items-center w-full bg-gray-50 border border-gray-200 rounded px-2 py-3 md:py-2">
              <UserRound size={20} className="text-sm text-gray-400" />
              <input
                type="text"
                value={role}
                name="role"
                onChange={(e) => setRole(e.target.value)}
                className="outline-none w-full h-full"
                placeholder="Enter role"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="link">Job Link</label>
            <div className="flex gap-3 items-center w-full bg-gray-50 border border-gray-200 rounded px-2 py-3 md:py-2">
              <Link size={20} className="text-sm text-gray-400" />
              <input
                type="text"
                value={link}
                name="link"
                onChange={(e) => setLink(e.target.value)}
                className="outline-none w-full h-full"
                placeholder="Enter Job Link"
              />
            </div>
          </div>
          <div className="flex justify-between gap-4">
            <div className="flex flex-col gap-2 w-full">
              <label htmlFor="status">Job Status</label>
              <div className="flex gap-3 items-center w-full bg-gray-50 border border-gray-200 rounded px-2 py-3 md:py-2">
                <BadgeCheck size={20} className="text-sm text-gray-400" />
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="outline-none w-full bg-transparent cursor-pointer"
                >
                  <option value="applied">Applied</option>
                  <option value="interview">Interview</option>
                  <option value="rejected">Rejected</option>
                  <option value="successful">Successful</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full">
              <label htmlFor="date">Application Date</label>
              <div className="flex gap-3 items-center w-full bg-gray-50 border border-gray-200 rounded px-2 py-3 md:py-2">
                <Calendar
                  size={20}
                  className="text-sm text-gray-400"
                />
                <input
                  type="date"
                  value={date}
                  name="date"
                  onChange={(e) => setDate(e.target.value)}
                  className="outline-none w-full h-full"
                  placeholder="Enter company name"
                />
              </div>
            </div>
          </div>
        </div>
        <button className="py-2 px-4 bg-blue-500 text-white rounded-full my-5 w-full md:w-auto cursor-pointer hover:bg-blue-600 transition-all duration-300" onClick={handleAddJob}>Add Application</button>
      </form>
    </div>
  );
};

export default FormCard;
