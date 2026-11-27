"use client";
import Link from "next/link";
import FormLeftUx from "./FormLeftUx";
import { useActionState } from "react";
import type { RegisterState } from "../types/registerTypes";
import { registerAction as registerUser } from "../serverAction/registerAction";

const initialState: RegisterState = {
  success: false,
  message: "",
};

export default function AdminRegisterForm() {
  const [state, formAction, pending] = useActionState(registerUser, initialState);

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <FormLeftUx />

      <section className="flex items-center justify-center bg-gray-50 px-6 py-12 md:px-12">
        <form action={formAction} noValidate className="w-full max-w-md">
          <div>
            <label htmlFor="companyName" className="mb-2 block text-sm font-medium text-gray-700">
              Company name
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              placeholder="Your company"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {state.errors?.companyName?.[0] && (
              <p className="mt-1 text-sm text-red-600">{state.errors.companyName[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
              Your name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your full name"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {state.errors?.name?.[0] && <p className="mt-1 text-sm text-red-600">{state.errors.name[0]}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {state.errors?.email?.[0] && <p className="mt-1 text-sm text-red-600">{state.errors.email[0]}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {state.errors?.password?.[0] && <p className="mt-1 text-sm text-red-600">{state.errors.password[0]}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-gray-700">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {state.errors?.confirmPassword?.[0] && (
              <p className="mt-1 text-sm text-red-600">{state.errors.confirmPassword[0]}</p>
            )}
          </div>
          {state.message && (
            <p role="alert" className="text-red-600">
              {state.message}
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-lg bg-gray-900 px-6 py-3.5 font-semibold text-white transition hover:bg-gray-700"
            disabled={pending}
          >
            {pending ? "Registering..." : "Register"}
          </button>

          <p className="mt-8 text-center text-sm text-gray-500">
            <Link href="/login" className="font-semibold text-blue-600 hover:text-blue-800">
              Already have an account / Sign In
            </Link>
          </p>
        </form>
      </section>
    </div>
  );
}
