import Navbar from "../components/Navbar";
import JobContent from "../components/JobContent";
import CreateJobCard from "../components/CreatJobCard";

const JobList = () => {
  return (
    <div className="flex flex-col h-dvh">
      <Navbar />
      <main className="grid grid-cols-5 gap-6 py-9 pl-6 pr-4 overflow-auto">
        <JobContent />
        <CreateJobCard />
      </main>
    </div>
  );
};

export default JobList;
