import React from 'react'
import { useActionState } from "react"
import { NavLink } from 'react-router-dom';


async function registerAction(_, formData) {
  const json = Object.fromEntries(formData);
  const res = await fetch('http://127.0.0.1:8000/register', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(json)
  });

  const data = await res.json();
  return data.message || "Registration Failed"

}

export default function RegisterPage() {


  const [message, formAction, isPending] = useActionState(registerAction, "", {
    withPending: true
  });
  return (
    <div className="bg-[#0f172a]  text-gray-300">

      <header className="bg-[#1e293b] border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-purple-600">
            HireHub
          </div>

          <nav className="hidden md:flex gap-6 text-sm font-medium  text-gray-300">
            <a href="#" className="hover:text-purple-600">Jobs</a>
            <a href="#" className="hover:text-purple-600">Companies</a>
            <a href="#" className="hover:text-purple-600">Services</a>
            <a href="#" className="hover:text-purple-600">Login</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">

        <section className="hidden md:block">
          <h1 className="text-3xl font-bold leading-snug">
            Find your dream job now
          </h1>

          <p className="mt-4  text-gray-300 max-w-md">
            Register with HireHub and get matched with the right opportunities.
            Build your profile and apply to jobs in top companies.
          </p>

          <ul className="mt-6 space-y-3 text-sm  text-gray-300">
            <li>✔ Trusted by thousands of recruiters</li>
            <li>✔ Personalized job recommendations</li>
            <li>✔ Easy apply & profile visibility</li>
          </ul>
        </section>

        <section className="bg-[#0f172a] border rounded-lg p-8 max-w-md w-full mx-auto">
          <h2 className="text-xl font-bold  text-gray-300">
            Create your HireHub profile
          </h2>

          <p className="text-sm text-gray-300 mt-1">
            Search & apply to jobs from India’s top companies
          </p>

          <form action={formAction} className="mt-6 space-y-4">

            <div>
              <label className="text-sm font-medium text-gray-300">
                Username
              </label>
              <input name='username' placeholder="Enter username"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none" />
            </div>

            <div>
              <label className="text-sm font-medium  text-gray-300">
                Email ID
              </label>
              <input type="email" name='email' placeholder="Enter email"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none" />
            </div>

            <div>
              <label className="text-sm font-medium  text-gray-300">
                Password
              </label>
              <input name='password' type="password" placeholder="Minimum 6 characters"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none" />
            </div>

            <button disabled={isPending} type='submit' className="w-full rounded-lg bg-purple-600 py-2.5
font-semibold text-white
hover:bg-purple-700 transition duration-200 shadow-sm">
              {isPending ? 'Registering...' : 'Register Now'}
            </button>

            <p className='text-center text-sm  text-gray-300'>{message}</p>

            <p className="text-xs text-gray-300 text-center">
              By registering, you agree to our
              <a href="#" className="text-purple-600 hover:underline"> Terms & Conditions</a>
            </p>

            <p className="text-sm text-center  text-gray-300">
              Already registered?
              <NavLink to={"/login"} className="text-purple-600 font-medium hover:underline">
                Login here
              </NavLink>
            </p>

          </form>
        </section>

      </main>

      <footer className="border-t bg-[#1e293b]">
        <div className="max-w-7xl mx-auto px-6 py-6 text-sm  text-gray-300 text-center">
          © 2026 HireHub.com | All rights reserved
        </div>
      </footer>

    </div>
  )
}
