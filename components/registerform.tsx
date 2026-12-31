"use client";

import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),
    mode: "onTouched",
    defaultValues: {
      username: "",
      email: "",
      password: "",
      role: "",
    },
  });

  const onSubmit = (data: RegisterDto) => {
    console.log("Registration data:", data);
    alert("Registration successful! Ready to send to backend.");
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-12 items-center">
        {/* Registration Form */}
        <div className="w-full max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Create Account
          </h1>

          <p className="text-sm text-gray-500 mb-8">
            Join CareBridge and take care of your health.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Username */}
            <div className="mb-5">
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Username
              </label>

              <input
                {...register("username")}
                type="text"
                placeholder="Enter your username"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
              />

              {errors.username && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.username.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="mb-5">
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Email
              </label>

              <input
                {...register("email")}
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
              />

              {errors.email && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="mb-5">
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Password
              </label>

              <input
                {...register("password")}
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
              />

              {errors.password && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Role */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Select Your Role
              </label>

              <select
                {...register("role")}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
              >
                <option value="">Select your role</option>
                <option value="Caregiver">Caregiver</option>
                <option value="Customer">Customer</option>
              </select>

              {errors.role && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.role.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-lg bg-purple-700 py-3 font-semibold text-white transition hover:bg-purple-800"
            >
              Sign Up
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="font-semibold text-purple-700 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>

        {/* CareBridge Branding */}
        <div className="hidden md:flex flex-col items-center justify-center text-center">
          <Image
            src="/image/carebridge-logo-from-reference.png"
            alt="CareBridge logo"
            width={240}
            height={240}
            className="w-60 h-auto mb-6"
            priority
          />

          <h2 className="text-3xl font-bold text-gray-800">
            Care<span className="text-purple-700">Bridge</span>
          </h2>

          <p className="text-sm text-gray-500 mt-3 max-w-xs">
            Connecting people with better healthcare. Your health, our priority.
          </p>
        </div>
      </div>
    </main>
  );
}
