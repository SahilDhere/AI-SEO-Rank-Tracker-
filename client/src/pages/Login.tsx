// import { Link } from "react-router-dom";
// import { SignIn, SignUp } from "@clerk/clerk-react";
// import { ChartNoAxesColumnIcon } from "lucide-react";

// export default function Login({ state }: { state: string }) {
//     return (
//         <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
//             {/* Logo */}
//             <Link to="/" className="flex items-center justify-center gap-2 mb-8">
//                 <ChartNoAxesColumnIcon />
//                 <span className="text-xl tracking-tight text-foreground">Rank Pilot</span>
//             </Link>

//             {/* Clerk handles the form, validation, verification and social login */}
//             {state === "login" ? (
//                 <SignIn routing="path" path="/login" signUpUrl="/register" fallbackRedirectUrl="/dashboard" />
//             ) : (
//                 <SignUp routing="path" path="/register" signInUrl="/login" fallbackRedirectUrl="/dashboard" />
//             )}
//         </div>
//     );
// }

import { Link } from "react-router-dom";
import { SignIn, SignUp } from "@clerk/clerk-react";
import { ChartNoAxesColumnIcon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// Change these to match the colors in your index.css
const clerkColors = {
    light: {
        colorPrimary: "#18181b",
        colorBackground: "#ffffff",
        colorText: "#09090b",
        colorTextSecondary: "#71717a",
        colorTextOnPrimaryBackground: "#ffffff",
        colorNeutral: "#09090b",
        colorInputBackground: "#ffffff",
        colorInputText: "#09090b",
    },
    dark: {
        colorPrimary: "#ffffff",
        colorBackground: "#111113",
        colorText: "#fafafa",
        colorTextSecondary: "#a1a1aa",
        colorTextOnPrimaryBackground: "#09090b",
        colorNeutral: "#ffffff",
        colorInputBackground: "#18181b",
        colorInputText: "#fafafa",
    },
};

export default function Login({ state }: { state: string }) {
    const { theme } = useTheme();

    const isDark =
        theme === "dark" ||
        (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

    const mode = isDark ? "dark" : "light";

    const appearance = {
        variables: { ...clerkColors[mode], borderRadius: "1rem" },
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
            {/* Logo */}
            <Link to="/" className="flex items-center justify-center gap-2 mb-8">
                <ChartNoAxesColumnIcon />
                <span className="text-xl tracking-tight text-foreground">Rank Pilot</span>
            </Link>

            {/* Clerk handles the form, validation, verification and social login */}
            {state === "login" ? (
                <SignIn key={mode} appearance={appearance} routing="path" path="/login" signUpUrl="/register" fallbackRedirectUrl="/dashboard" />
            ) : (
                <SignUp key={mode} appearance={appearance} routing="path" path="/register" signInUrl="/login" fallbackRedirectUrl="/dashboard" />
            )}
        </div>
    );
}