import { Link } from "react-router-dom";
import { SignIn, SignUp } from "@clerk/clerk-react";
import { ChartNoAxesColumnIcon } from "lucide-react";

export default function Login({ state }: { state: string }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
            {/* Logo */}
            <Link to="/" className="flex items-center justify-center gap-2 mb-8">
                <ChartNoAxesColumnIcon />
                <span className="text-xl tracking-tight text-foreground">Rank Pilot</span>
            </Link>

            {/* Clerk handles the form, validation, verification and social login */}
            {state === "login" ? (
                <SignIn routing="path" path="/login" signUpUrl="/register" fallbackRedirectUrl="/dashboard" />
            ) : (
                <SignUp routing="path" path="/register" signInUrl="/login" fallbackRedirectUrl="/dashboard" />
            )}
        </div>
    );
}