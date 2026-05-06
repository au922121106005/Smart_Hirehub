import { useState } from "react";

export default function MatchResumePage() {

    const [resume, setResume] = useState("");
    const [jobDesc, setJobDesc] = useState("");
    const [result, setResult] = useState(null);

    async function handleMatch() {
        const res = await fetch("http://127.0.0.1:8000/match-resume/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                resume: resume,
                job_desc: jobDesc
            })
        });

        const data = await res.json();
        setResult(data);
    }

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-6">

            <h1 className="text-2xl font-bold text-center mb-6">
                Resume Matcher ATS
            </h1>

            {/* INPUT SECTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* RESUME CARD */}
                <div className="bg-[#1e293b] p-4 rounded-lg">
                    <h2 className="font-semibold mb-2">Your Resume</h2>
                    <textarea
                        className="w-full h-64 p-2 text-black rounded"
                        placeholder="Paste your resume content here..."
                        value={resume}
                        onChange={(e) => setResume(e.target.value)}
                    />
                </div>

                {/* JOB DESCRIPTION CARD */}
                <div className="bg-[#1e293b] p-4 rounded-lg">
                    <h2 className="font-semibold mb-2">Job Description</h2>
                    <textarea
                        className="w-full h-64 p-2 text-black rounded"
                        placeholder="Paste job description here..."
                        value={jobDesc}
                        onChange={(e) => setJobDesc(e.target.value)}
                    />
                </div>

            </div>

            {/* BUTTON */}
            <div className="text-center mt-6">
                <button
                    onClick={handleMatch}
                    className="bg-indigo-500 px-6 py-2 rounded-lg font-semibold hover:bg-indigo-600"
                >
                    Generate Match
                </button>
            </div>

            {/* RESULT */}
            {result && (
                <div className="mt-8 bg-[#1e293b] p-5 rounded-lg">

                    <h2 className="text-xl font-bold mb-3">
                        Score: {result.score}%
                    </h2>

                    <p><b>Matched:</b> {result.matched_keywords.join(", ")}</p>

                    <p className="mt-2"><b>Missing:</b> {result.missing_keywords.join(", ")}</p>

                    <p className="mt-4"><b>AI Summary:</b></p>
                    <p className="text-gray-300">{result.improved_summary}</p>

                </div>
            )}

        </div>
    );
}