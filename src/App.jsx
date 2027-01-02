import { useEffect, useState } from 'react'
import './App.css'
import Navber from './components/Navber'
import StatusCard from './components/StatusCard'
import {BriefcaseBusiness, CircleCheck, CircleFadingCheck, CircleX, Home, Send} from 'lucide-react'
import FormCard from './components/FormCard'
import Joblist from './components/Joblist'

function App() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("applied");
  const [date, setDate] = useState("");
  const [link, setLink] = useState("");
  const [application, setApplication] = useState(()=>{
    const storedApplication = localStorage.getItem("application");
    return storedApplication ? JSON.parse(storedApplication) : [];
  });

  useEffect(()=>{
    localStorage.setItem("application", JSON.stringify(application));
  }, [application])
  const total = application.length;
  const applied = application.filter((job)=>job.status === "applied").length;
  const interview = application.filter((job)=>job.status === "interview").length;
  const rejected = application.filter((job)=>job.status === "rejected").length;
  const successful = application.filter((job)=>job.status === "successful").length;

  const handleAddJob = (e)=>{
    e.preventDefault();
    if(!company.trim() || !role.trim()){
      return;
    }
    const newJob = {id:Date.now(), company, role, status, date, link};
    setApplication((prev)=>[newJob, ...prev]);
    setCompany("");
    setRole("");
    setStatus("applied");
    setDate("");
    setLink("");
  }
  
  return (
    <>
      <Navber/>
      <div className='grid gap-3 grid-cols-2 md:grid-cols-5 mx-4 md:mx-10 my-4 md:my-6'>
        <StatusCard label="Total" count={total} color="text-blue-600" bg="bg-blue-100" icon={<BriefcaseBusiness />}/>
        <StatusCard label = "Applied" color="text-purple-600" bg="bg-purple-100" count={applied} icon={<Send />}/>
        <StatusCard label = "Interview" color="text-yellow-600" bg="bg-yellow-100" count={interview} icon={<CircleFadingCheck />}/>
        <StatusCard label = "Rejected" color="text-red-600" bg="bg-red-100" count={rejected} icon={<CircleX />}/>
        <StatusCard label = "Successful" color="text-green-600" bg="bg-green-100" count={successful} icon={<CircleCheck />}/>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mx-4 md:mx-10 my-4 md:my-6'>
        <FormCard handleAddJob={handleAddJob} setCompany={setCompany} setRole={setRole} setStatus={setStatus} setDate={setDate} setLink={setLink} company={company} role={role} status={status} date={date} link={link} />
        <Joblist application={application}/>
      </div>
    </>
  )
}

export default App
