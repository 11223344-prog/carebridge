"use client";

import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),
    mode: "onTouched",
  });

  const onSubmit = (data: LoginDto) => {
    console.log("Login data:", data);
    alert("Login successful! Welcome to CareBridge.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 py-8">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Login Form */}
        <div className="w-full max-w-md mx-auto rounded-xl border border-gray-200 p-8 shadow-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-purple-700">
              Welcome Back!
            </h1>
            <p className="text-gray-500 mt-2">
              Please login to your CareBridge account.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-600"
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                {...register("password")}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-600"
              />
              {errors.password && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                href="/auth/forgotpassword"
                className="text-sm text-purple-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-purple-700 py-3 font-semibold text-white hover:bg-purple-800 transition"
            >
              Login
            </button>

            {/* Register Link */}
            <p className="text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                href="/auth/register"
                className="font-semibold text-purple-700 hover:underline"
              >
                Register
              </Link>
            </p>
          </form>
        </div>

        {/* CareBridge Branding */}
        <div className="hidden md:flex flex-col items-center justify-center text-center">
          <Image
            src="/image/carebridge-logo-from-reference.png"
            alt="CareBridge logo"
            width={240}
            height={240}
            className="w-60 h-auto mb-6 object-contain"
            priority
          />
          <h2 className="text-3xl font-bold text-purple-700">CareBridge</h2>
          <p className="mt-3 text-gray-500 max-w-xs">
            Connecting people with compassionate care.
          </p>
        </div>
      </div>
    </div>
  );
}
