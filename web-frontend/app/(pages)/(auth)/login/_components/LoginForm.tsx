"use client";

/* NEXT */
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/* COMPONENTS */
import { Button } from "@/app/_components/ui/Button";
import { Input } from "@/app/_components/ui/Input";
import { Label } from "@/app/_components/ui/Label";

/* ICONS */
import { Eye, EyeOff } from "lucide-react";


const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-white w-[415px] rounded-xl border p-12 flex flex-col gap-8 shadow-md">
      <Image
        alt="Clinic Logo"
        src="/jau_logo.png"
        width={280}
        height={50}
        className="h-auto w-[220px] mx-auto"
      />

      <form className="flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-gray-800">Login</h1>

        <div className="flex flex-col gap-5">
          {/* Email */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="email_address" is_required>
              Email Address
            </Label>
            <Input
              id="email_address"
              placeholder="johndoe@gmail.com"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="password" is_required>
              Password
            </Label>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="********"
              RightIcon={
                showPassword ? (
                  <button type="button" onClick={() => setShowPassword(false)}>
                    <EyeOff className="w-5 h-5 text-gray-600" />
                  </button>
                ) : (
                  <button type="button" onClick={() => setShowPassword(true)}>
                    <Eye className="w-5 h-5 text-gray-600" />
                  </button>
                )
              }
            />
          </div>

          {/* Login Button */}
          <Button
            variant="default"
            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold transition-colors"
          >
            Login
          </Button>
        </div>
      </form>

      {/* Register Redirect */}
      <p className="text-center text-gray-600 text-sm">
        Don’t have an account?{" "}
        <Link
          href="/register"
          className="text-teal-700 hover:underline font-medium"
        >
          Register
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
