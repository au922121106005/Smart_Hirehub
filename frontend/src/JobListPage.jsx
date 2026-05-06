import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function JobListPage() {
    const [jobs, setJobs] = useState([]);
    const username = localStorage.getItem("username");

    useEffect(() => {
        fetch("http://127.0.0.1:8000/jobs")
            .then((res) => res.json())
            .then(setJobs);
    }, []);

    return (
        <div className="min-h-screen flex flex-col bg-[#0f172a] text-white">

            {/* HEADER */}
            <header className="border-b border-[#1e293b] bg-[#020617]">
                <div className="max-w-7xl mx-auto flex justify-between px-6 py-4">
                    <h1 className="text-xl font-bold text-indigo-400">HireHub AI</h1>

                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-400">Hi, {username}</span>
                        <div className="h-8 w-8 flex items-center justify-center rounded-full bg-indigo-500 text-black font-bold">
                            {username?.[0]?.toUpperCase()}
                        </div>
                    </div>
                </div>
            </header>

            {/* MAIN */}
            <main className="max-w-7xl mx-auto w-full px-6 py-10 flex-1">

                <h2 className="text-3xl font-bold mb-2">🔥 Recommended Jobs</h2>
                <p className="text-gray-400 mb-6">AI-powered job suggestions</p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.length === 0 ? (
                        <p>No Jobs Found</p>
                    ) : (
                        jobs.map((job) => (
                            <div
                                key={job.id}
                                className="rounded-xl border border-[#1e293b] bg-[#020617] p-5 
             transition duration-300 
             hover:shadow-lg hover:shadow-indigo-500/20 
             hover:-translate-y-1"
                            >
                                <h3 className="text-lg font-semibold text-indigo-400 
                 drop-shadow-[0_0_6px_rgba(99,102,241,0.6)]">
                                    {job.title}
                                </h3>

                                <p className="text-gray-400 mt-1">{job.company}</p>

                                <div className="mt-3 text-sm text-gray-400 space-y-1">
                                    <p>📍 {job.location}</p>
                                    <p>💰 {job.salary_range}</p>
                                </div>

                                <NavLink
                                    to={`/apply/${job.id}`}
                                    className="mt-4 inline-block bg-indigo-500 px-4 py-2 rounded-lg text-sm font-semibold 
               hover:bg-indigo-600 transition shadow-md shadow-indigo-500/30"
                                >
                                    Apply →
                                </NavLink>
                            </div>
                        ))
                    )}
                </div>
            </main>

            {/* FOOTER */}
            <footer className="border-t border-[#1e293b] text-center py-4 text-gray-500">
                © 2026 HireHub AI
            </footer>
        </div>
    );
}