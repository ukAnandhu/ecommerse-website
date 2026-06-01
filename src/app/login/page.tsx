"use client"
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { User } from "@/types/auth";
import api from "@/lib/api";

export default function LoginPage() {
  const { setAuth } = useAuthStore();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post('/auth/login', {
        username: data.username,
        password: data.password,
        expiresInMins: 30,
      });

      return response.data;
    },
    onSuccess: (data) => {
      const { accessToken, ...user } = data;
      setAuth(user as User, accessToken);
      router.push("/");
    },
  });

  const onSubmit = (data: any) => {
    loginMutation.mutate(data);
  };

  return (
    <section className="w-full min-h-[80vh] flex items-center justify-center px-4 bg-white">
      {/* Container */}
      <div className="w-full max-w-[450px] flex flex-col items-center">
        {/* Heading */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <h1 className="text-3xl font-light text-gray-700 font-serif">
            Login
          </h1>
          <div className="w-8 h-[1px] bg-gray-800"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
          {/* Error Message */}
          {loginMutation.isError && (
            <div className="bg-red-50 text-red-500 text-xs p-3 border border-red-200 text-center">
              {loginMutation.error instanceof Error ? loginMutation.error.message : "Something went wrong"}
            </div>
          )}

          {/* Username */}
          <div className="flex flex-col gap-1">
            <input
              type="text"
              placeholder="Username"
              {...register("username", { required: "Username is required" })}
              className={`
                w-full
                border
                ${errors.username ? "border-red-500" : "border-gray-400"}
                px-4
                py-3
                bg-transparent
                text-sm
                outline-none
                focus:border-gray-800
                placeholder:text-gray-400
              `}
            />
            {errors.username && (
              <span className="text-xs text-red-500">{errors.username.message as string}</span>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <input
              type="password"
              placeholder="Password"
              {...register("password", { required: "Password is required" })}
              className={`
                w-full
                border
                ${errors.password ? "border-red-500" : "border-gray-400"}
                px-4
                py-3
                bg-transparent
                text-sm
                outline-none
                focus:border-gray-800
                placeholder:text-gray-400
              `}
            />
            {errors.password && (
              <span className="text-xs text-red-500">{errors.password.message as string}</span>
            )}
          </div>

          {/* Links */}
          <div className="flex justify-between text-xs text-gray-800 mt-2">
            <button
              type="button"
              className="hover:text-black transition-colors"
            >
              Forgot your password?
            </button>
            <Link href="/signup" className="hover:text-black transition-colors">
              Create account
            </Link>
          </div>

          {/* Button */}
          <div className="flex justify-center pt-6">
            <button
              type="submit"
              disabled={loginMutation.isPending}
              className={`
                bg-black
                text-white
                px-10
                py-3
                text-sm
                font-medium
                hover:bg-gray-800
                transition
                duration-300
                uppercase
                tracking-wider
                ${loginMutation.isPending ? "opacity-50 cursor-not-allowed" : ""}
              `}
            >
              {loginMutation.isPending ? "Signing In..." : "Sign In"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
