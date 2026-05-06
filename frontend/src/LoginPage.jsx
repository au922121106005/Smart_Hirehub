import { useActionState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

async function loginAction(_, formData) {
  const json = Object.fromEntries(formData);

  const res = await fetch("http://127.0.0.1:8000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(json),
  });

  const data = await res.json();

  if (res.ok) {
    localStorage.setItem("userId", data.user_id);
    localStorage.setItem("username", data.username);
  }

  return data.message || "Login Failed";
}

export default function LoginPage() {
  const [message, formAction, isPending] = useActionState(loginAction, "", {
    withPending: true,
  });

  const navigate = useNavigate();

  if (message === "Login Successful") {
    navigate("/jobs");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">

      <div className="bg-[#1e293b] p-8 rounded-xl w-full max-w-md border border-[#334155]">

        <h2 className="text-2xl font-bold text-center text-indigo-400">
          HireHub AI
        </h2>

        <p className="text-center text-gray-400 text-sm mt-1">
          Login to continue
        </p>

        <form action={formAction} className="mt-6 space-y-4">

          <input
            name="username"
            placeholder="Username"
            className="w-full p-3 rounded-lg bg-[#0f172a] border border-[#334155] focus:border-indigo-500 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-[#0f172a] border border-[#334155] focus:border-indigo-500 outline-none"
          />

          <button
            disabled={isPending}
            className="w-full bg-indigo-500 py-2 rounded-lg font-semibold hover:bg-indigo-600 transition"
          >
            {isPending ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm text-gray-400">{message}</p>

          <p className="text-center text-sm text-gray-400">
            No account?{" "}
            <NavLink to="/register" className="text-indigo-400">
              Register
            </NavLink>
          </p>
        </form>
      </div>
    </div>
  );
}