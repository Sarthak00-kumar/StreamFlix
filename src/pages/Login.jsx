import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useForm } from "react-hook-form";
import Back from "../components/Back";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    console.log(data);
    navigate("/welcome");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-950">
      <Back />

      <div className="w-[400px] bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
        <h1 className="text-5xl font-bold text-blue-600 text-center">
          StreamFlix
        </h1>

        <p className="text-center text-gray-300 mt-2 mb-8">Welcome Back!</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div className="relative mb-2">
            <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

            <input
              type="email"
              placeholder="Email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email",
                },
              })}
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-900 text-white outline-none border border-gray-700"
            />
          </div>

          {errors.email && (
            <p className="text-red-500 text-sm mb-4">{errors.email.message}</p>
          )}

          {/* Password */}
          <div className="relative mb-2">
            <FaLock className="absolute left-4 top-4 text-gray-400" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className="w-full pl-12 pr-12 py-3 rounded-lg bg-gray-900 text-white outline-none border border-gray-700"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-gray-400"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {errors.password && (
            <p className="text-red-500 text-sm mb-4">
              {errors.password.message}
            </p>
          )}

          {/* Remember */}
          <div className="flex justify-between text-sm text-gray-300 mb-6">
            <label>
              <input type="checkbox" className="mr-2" />
              Remember Me
            </label>

            <button type="button">Forgot Password?</button>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 hover:scale-105 text-white py-3 rounded-lg font-bold transition-all duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
