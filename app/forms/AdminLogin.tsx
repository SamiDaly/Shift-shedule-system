"use client";
import Link from "next/link";
import FormLeftUx from "./FormLeftUx";
import { useActionState } from "react";
import { LoginState } from "../types/loginType";
import { loginAction } from "../serverAction/loginAction";

const initialLoginState: LoginState = {
  success: false,
  message: "",
  errors: {},
};
export default function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialLoginState);

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <FormLeftUx />

      <section className="flex items-center justify-center bg-gray-50 px-6 py-12 md:px-12">
        <form action={formAction} className="w-full max-w-md" noValidate>
          <fieldset disabled={pending}>
            <div className="mb-10">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900"></h2>

              <p className="mt-2 text-gray-500"></p>
            </div>

            {state.message ? (
              <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {state.message}
              </div>
            ) : null}

            <div className="space-y-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                {state.errors?.email?.[0] ? <p className="mt-1 text-sm text-red-600">{state.errors.email[0]}</p> : null}
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                {state.errors?.password?.[0] ? (
                  <p className="mt-1 text-sm text-red-600">{state.errors.password[0]}</p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={pending}
                className="w-full rounded-lg bg-gray-900 px-6 py-3.5 font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? "Signing in..." : "Sign In"}
              </button>
            </div>

            <p className="mt-8 text-center text-sm text-gray-500">
              <Link href="/forgot-password" className="font-semibold text-blue-600 hover:text-blue-800">
                Forget password
              </Link>
            </p>
          </fieldset>
        </form>
      </section>
    </div>
  );
}
