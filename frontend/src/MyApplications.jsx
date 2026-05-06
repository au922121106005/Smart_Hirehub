import React, { useEffect, useState } from "react";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/my-applications/?user_id=${userId}`)
      .then(res => res.json())
      .then(data => setApplications(data))
      .catch(err => console.log(err));
  }, [userId]);

  return (
    <div className="p-6 text-white bg-[#0f172a] min-h-screen">
      <h1 className="text-2xl font-bold mb-6">My Applications</h1>

      {applications.length === 0 ? (
        <p className="text-gray-400">No applications yet.</p>
      ) : (
        applications.map((job) => (
          <div
            key={job.id}
            className="bg-[#1e293b] p-4 mb-4 rounded-lg shadow"
          >
            <h2 className="text-lg font-semibold">{job.title}</h2>
            <p className="text-gray-400">{job.company}</p>

            <p className="text-green-500 font-medium mt-2">
              Applied ✓
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyApplications;