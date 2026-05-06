import React from "react";
import { useActionState } from "react";
import { NavLink, useParams } from "react-router-dom";

export default function ApplyJobPage() {
  const username = localStorage.getItem("username");

  const { jobId } = useParams();
  const userId = localStorage.getItem("userId");

  const [result, formAction, isPending] = useActionState(
    applyJobAction,
    null,
    { withPending: true }
  );

  // ✅ ONLY APPLY JOB (NO MATCH API)
  async function applyJobAction(_, formData) {
    const res = await fetch("http://127.0.0.1:8000/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        job: jobId,
        applicant: userId,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return { message: data.message, success: false };
    }

    return {
      message: data.message,
      success: true,
    };
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-gray-300 flex flex-col">
      
      {/* HEADER */}
      <header className="border-b bg-[#1e293b]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-purple-600 tracking-wide">
            HireHub
          </h1>

          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-300">
            <NavLink to="/jobs">Jobs</NavLink>
            <NavLink to="/match">Match Resume</NavLink>
            <NavLink to="/applications">My Applications</NavLink>
          </nav>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-300">
              Hello, {username}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500 text-sm font-semibold text-white">
              {username ? username[0].toUpperCase() : "U"}
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="min-h-[calc(100vh-140px)] px-4">
        <div className="max-w-7xl mx-auto pt-6">
          <NavLink
            to="/jobs"
            className="inline-flex items-center gap-2 mb-4 text-sm font-medium text-purple-600 hover:underline"
          >
            ← Back to Jobs
          </NavLink>
        </div>

        <div className="flex items-center justify-center py-10">
          <div className="w-full max-w-md rounded-lg border bg-[#1e293b] p-6">

            <h2 className="text-lg font-semibold text-white">
              Apply for this job
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              Your profile will be shared with the recruiter
            </p>

            <form action={formAction} className="mt-5 space-y-4">

              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-500 py-2.5 font-semibold text-white hover:bg-purple-700 transition"
              >
                {isPending ? "Applying..." : "Apply Now"}
              </button>

              {/* ✅ CLEAN RESULT UI */}
              {result && (
                <div className="mt-4 p-4 rounded-lg bg-[#0f172a] text-white text-center">

                  <p className="font-semibold">
                    {result.message || "Application Submitted"} ✅
                  </p>

                  {result.success && (
                    <p className="text-sm mt-1">
                      You can view your application in the My Applications page.
                    </p>
                  )}

                </div>
              )}

            </form>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t bg-[#1e293b]">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-400">
          © 2026 HireHub.com | All rights reserved
        </div>
      </footer>

    </div>
  );
}