// import { PricingTable } from "@clerk/clerk-react";

// export default function Pricing() {
//     return (
//         <section className="relative md:min-h-screen flex flex-col justify-center items-center max-lg:py-24">
//             <div className="bg-dot-pattern absolute inset-0 -z-1 opacity-10"></div>
//             <div className="max-w-5xl w-full mx-auto px-4">
//                 <div className="text-center mb-14">
//                     <h2 className="text-3xl sm:text-4xl font-semibold mb-4 text-foreground">
//                         Simple <span className="gradient-text">Pricing</span>
//                     </h2>
//                     <p className="text-muted-foreground">Start free. Upgrade when you need more.</p>
//                 </div>

//                 <PricingTable
//                     newSubscriptionRedirectUrl="/dashboard"
//                     appearance={{
//                         variables: {
//                             colorPrimary: "var(--primary)",
//                             colorBackground: "var(--card)",
//                             colorText: "var(--foreground)",
//                             colorTextSecondary: "var(--muted-foreground)",
//                             colorTextOnPrimaryBackground: "var(--background)",
//                             colorNeutral: "var(--foreground)",
//                             borderRadius: "1rem",
//                         },
//                     }}
//                 />
//             </div>
//         </section>
//     );
// }


import { PricingTable } from "@clerk/clerk-react";
import { useTheme } from "../../context/ThemeContext";

// Change these to match the colors in your index.css
const clerkColors = {
    light: {
        colorPrimary: "#18181b",
        colorBackground: "#ffffff",
        colorText: "#09090b",
        colorTextSecondary: "#71717a",
        colorTextOnPrimaryBackground: "#ffffff",
        colorNeutral: "#09090b",
    },
    dark: {
        colorPrimary: "#ffffff",
        colorBackground: "#111113",
        colorText: "#fafafa",
        colorTextSecondary: "#a1a1aa",
        colorTextOnPrimaryBackground: "#09090b",
        colorNeutral: "#ffffff",
    },
};

export default function Pricing() {
    const { theme } = useTheme();

    const isDark =
        theme === "dark" ||
        (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

    const mode = isDark ? "dark" : "light";

    return (
        <section className="relative md:min-h-screen flex flex-col justify-center items-center max-lg:py-24">
            <div className="bg-dot-pattern absolute inset-0 -z-1 opacity-10"></div>
            <div className="max-w-5xl w-full mx-auto px-4">
                <div className="text-center mb-14">
                    <h2 className="text-3xl sm:text-4xl font-semibold mb-4 text-foreground">
                        Simple <span className="gradient-text">Pricing</span>
                    </h2>
                    <p className="text-muted-foreground">Start free. Upgrade when you need more.</p>
                </div>

                <PricingTable
                    key={mode} // reloads the table when the theme changes
                    newSubscriptionRedirectUrl="/dashboard"
                    appearance={{
                        variables: { ...clerkColors[mode], borderRadius: "1rem" },
                    }}
                />
            </div>
        </section>
    );
}