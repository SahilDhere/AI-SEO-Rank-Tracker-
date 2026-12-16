// import { Link, useLocation } from "react-router-dom";
// import { useTheme } from "../context/ThemeContext";
// import {
//     Search,
//     BarChart3,
//     History,
//     Menu,
//     X,
//     Target,
//     Sun,
//     Moon,
//     ChartNoAxesColumnIcon,
//     Zap,
// } from "lucide-react";
// import { useState } from "react";
// import { useApp } from "../context/AppContext";
// import { UserButton } from "@clerk/clerk-react";

// export default function Navbar() {
//     const { user, isSignedIn } = useApp();

//     const { theme, setTheme } = useTheme();
//     const location = useLocation();
//     const [mobileOpen, setMobileOpen] = useState(false);

//     const isFree = user?.plan === "free";

//     const isActive = (path: string) => location.pathname === path;

//     const navLinks = [
//         { path: "/dashboard", label: "Dashboard", icon: <BarChart3 size={18} /> },
//         { path: "/analyze", label: "Analyze", icon: <Search size={18} /> },
//         { path: "/rank-tracker", label: "Rank Tracker", icon: <Target size={18} /> },
//         { path: "/history", label: "History", icon: <History size={18} /> },
//     ];

//     return (
//         <nav className="fixed top-0 w-full bg-background/70 backdrop-blur-lg z-50">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6">
//                 <div className="flex items-center justify-between h-16">

//                     {/* Logo */}
//                     <Link to="/" className="flex items-center gap-2 group">
//                         <ChartNoAxesColumnIcon />
//                         <span className="text-xl tracking-tight text-foreground">
//                             Rank Pilot
//                         </span>
//                     </Link>

//                     {/* Desktop Navigation */}
// {/*                     
//                     {isSignedIn && (
//                         <div className="hidden md:flex items-center gap-1">
//                             {navLinks.map((link) => (
//                                 <Link
//                                     key={link.path}
//                                     to={link.path}
//                                     className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
//                                         isActive(link.path)
//                                             ? "bg-accent/5 text-accent font-medium"
//                                             : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
//                                     }`}
//                                 >
//                                     {link.icon}
//                                     {link.label}
//                                 </Link>
//                             ))}
//                         </div>
//                     )}
//                     */}

//                     {/* Desktop Navigation */}
// {isSignedIn && (
//     <div className="hidden md:flex items-center gap-1">
//         {navLinks.map((link) => (
//             <Link
//                 key={link.path}
//                 to={link.path}
//                 className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
//                     isActive(link.path)
//                         ? "bg-accent/5 text-accent font-medium"
//                         : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
//                 }`}
//             >
//                 {link.icon}
//                 {link.label}
//             </Link>
//         ))}
//     </div>
// )}

//                     {/* Right Side - Desktop */}
//                     <div className="hidden md:flex items-center gap-3">

//                         {/* Theme Toggle */}
//                         <button
//                             onClick={() =>
//                                 setTheme(theme === "dark" ? "light" : "dark")
//                             }
//                             className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors flex items-center justify-center"
//                             aria-label="Toggle theme"
//                         >
//                             {theme === "dark" ? (
//                                 <Sun size={18} />
//                             ) : (
//                                 <Moon size={18} />
//                             )}
//                         </button>

//                         {isSignedIn ? (
//                             <>

//                                 {/* Upgrade Button */}
//                                 {isFree && (
//                                     <Link
//                                         to="/upgrade"
//                                         className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-sm font-medium hover:opacity-90 transition-opacity"
//                                         style={{ color: "var(--background)" }}
//                                     >
//                                         <Zap size={14} />
//                                         Upgrade
//                                     </Link>
//                                 )}

//                                 {/* Clerk Profile + Logout */}
//                                 <div className="flex items-center gap-3">

//                                     <UserButton
//                                         showName={false}
//                                         userProfileMode="modal"
//                                     />

//                                     {/* <button
//                                         onClick={handleLogout}
//                                         className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
//                                     >
//                                         <LogOut size={16} />
//                                         Logout
//                                     </button> */}

//                                 </div>
//                             </>
//                         ) : (
//                             <>
//                                 <Link
//                                     to="/login"
//                                     className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
//                                 >
//                                     Log In
//                                 </Link>

//                                 <Link
//                                     to="/register"
//                                     className="px-5 py-2 rounded-full bg-primary text-sm transition-opacity"
//                                     style={{ color: "var(--background)" }}
//                                 >
//                                     Get Started
//                                 </Link>
//                             </>
//                         )}
//                     </div>

//                     {/* Mobile Toggle */}
//                     <div className="flex items-center gap-2 md:hidden">

//                         <button
//                             onClick={() =>
//                                 setTheme(theme === "dark" ? "light" : "dark")
//                             }
//                             className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors"
//                         >
//                             {theme === "dark" ? (
//                                 <Sun size={18} />
//                             ) : (
//                                 <Moon size={18} />
//                             )}
//                         </button>

//                         <button
//                             className="text-muted-foreground hover:text-foreground p-2"
//                             onClick={() => setMobileOpen(!mobileOpen)}
//                         >
//                             {mobileOpen ? (
//                                 <X size={24} />
//                             ) : (
//                                 <Menu size={24} />
//                             )}
//                         </button>
//                     </div>

//                 </div>
//             </div>

//             {/* Mobile Menu */}
//             {mobileOpen && (
//                 <div className="md:hidden border-b border-border bg-background origin-top">
//                     <div className="px-4 py-3 space-y-1">

//                         {isSignedIn ? (
//                             <>
//                                 {/* Mobile Navigation Links */}
//                                 <div className="py-2 space-y-1">
//                                     {navLinks.map((link) => (
//                                         <Link
//                                             key={link.path}
//                                             to={link.path}
//                                             onClick={() => setMobileOpen(false)}
//                                             className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all ${
//                                                 isActive(link.path)
//                                                     ? "bg-accent/10 text-accent"
//                                                     : "text-muted-foreground hover:text-foreground hover:bg-muted"
//                                             }`}
//                                         >
//                                             {link.icon}
//                                             {link.label}
//                                         </Link>
//                                     ))}

//                                     {/* Upgrade */}
//                                     {isFree && (
//                                         <Link
//                                             to="/upgrade"
//                                             onClick={() => setMobileOpen(false)}
//                                             className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-primary hover:bg-primary/10"
//                                         >
//                                             <Zap size={18} />
//                                             Upgrade to Pro
//                                         </Link>
//                                     )}
//                                 </div>

//                                 {/* Clerk Profile + Logout */}
//                                 <div className="flex items-center gap-4 px-3 py-3 border-t border-border mt-2">

//                                     <UserButton
//                                         showName={false}
//                                         userProfileMode="modal"
//                                     />

//                                     {/* <button
//                                         onClick={() => {
//                                             handleLogout();
//                                             setMobileOpen(false);
//                                         }}
//                                         className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-danger hover:bg-danger/10"
//                                     >
//                                         <LogOut size={18} />
//                                         Logout
//                                     </button> */}

//                                 </div>
//                             </>
//                         ) : (
//                             <div className="py-2 space-y-2">

//                                 <Link
//                                     to="/login"
//                                     onClick={() => setMobileOpen(false)}
//                                     className="block px-3 py-3 text-sm font-medium text-foreground text-center rounded-lg hover:bg-muted"
//                                 >
//                                     Log In
//                                 </Link>

//                                 <Link
//                                     to="/register"
//                                     onClick={() => setMobileOpen(false)}
//                                     className="block px-3 py-3 text-sm font-semibold text-center rounded-lg bg-primary"
//                                     style={{ color: "var(--background)" }}
//                                 >
//                                     Get Started
//                                 </Link>

//                             </div>
//                         )}

//                     </div>
//                 </div>
//             )}

//         </nav>
//     );
// }

import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import {
    Search,
    BarChart3,
    History,
    Menu,
    X,
    Target,
    Sun,
    Moon,
    ChartNoAxesColumnIcon,
    Zap,
} from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { UserButton } from "@clerk/clerk-react";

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

export default function Navbar() {
    const { user, isSignedIn } = useApp();

    const { theme, setTheme } = useTheme();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isFree = user?.plan === "free";

    const isActive = (path: string) => location.pathname === path;

    const isDark =
        theme === "dark" ||
        (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

    const mode = isDark ? "dark" : "light";

    const appearance = {
        variables: { ...clerkColors[mode], borderRadius: "1rem" },
    };

    const toggleTheme = () => setTheme(isDark ? "light" : "dark");

    // Profile button that follows the light/dark theme
    const profileButton = (
        <UserButton
            key={mode}
            showName={false}
            userProfileMode="modal"
            appearance={appearance}
            userProfileProps={{ appearance }}
        />
    );

    const navLinks = [
        { path: "/dashboard", label: "Dashboard", icon: <BarChart3 size={18} /> },
        { path: "/analyze", label: "Analyze", icon: <Search size={18} /> },
        { path: "/rank-tracker", label: "Rank Tracker", icon: <Target size={18} /> },
        { path: "/history", label: "History", icon: <History size={18} /> },
    ];

    return (
        <nav className="fixed top-0 w-full bg-background/70 backdrop-blur-lg z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <ChartNoAxesColumnIcon />
                        <span className="text-xl tracking-tight text-foreground">
                            Rank Pilot
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    {isSignedIn && (
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                                        isActive(link.path)
                                            ? "bg-accent/5 text-accent font-medium"
                                            : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
                                    }`}
                                >
                                    {link.icon}
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Right Side - Desktop */}
                    <div className="hidden md:flex items-center gap-3">

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors flex items-center justify-center"
                            aria-label="Toggle theme"
                        >
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        {isSignedIn ? (
                            <>
                                {/* Upgrade Button */}
                                {isFree && (
                                    <Link
                                        to="/upgrade"
                                        className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-sm font-medium hover:opacity-90 transition-opacity"
                                        style={{ color: "var(--background)" }}
                                    >
                                        <Zap size={14} />
                                        Upgrade
                                    </Link>
                                )}

                                {/* Clerk Profile + Logout */}
                                {profileButton}
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    Log In
                                </Link>

                                <Link
                                    to="/register"
                                    className="px-5 py-2 rounded-full bg-primary text-sm transition-opacity"
                                    style={{ color: "var(--background)" }}
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <div className="flex items-center gap-2 md:hidden">

                        <button
                            onClick={toggleTheme}
                            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors"
                            aria-label="Toggle theme"
                        >
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        <button
                            className="text-muted-foreground hover:text-foreground p-2"
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden border-b border-border bg-background origin-top">
                    <div className="px-4 py-3 space-y-1">

                        {isSignedIn ? (
                            <>
                                {/* Mobile Navigation Links */}
                                <div className="py-2 space-y-1">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.path}
                                            to={link.path}
                                            onClick={() => setMobileOpen(false)}
                                            className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all ${
                                                isActive(link.path)
                                                    ? "bg-accent/10 text-accent"
                                                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                            }`}
                                        >
                                            {link.icon}
                                            {link.label}
                                        </Link>
                                    ))}

                                    {/* Upgrade */}
                                    {isFree && (
                                        <Link
                                            to="/upgrade"
                                            onClick={() => setMobileOpen(false)}
                                            className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-primary hover:bg-primary/10"
                                        >
                                            <Zap size={18} />
                                            Upgrade to Pro
                                        </Link>
                                    )}
                                </div>

                                {/* Clerk Profile + Logout */}
                                <div className="flex items-center gap-4 px-3 py-3 border-t border-border mt-2">
                                    {profileButton}
                                </div>
                            </>
                        ) : (
                            <div className="py-2 space-y-2">

                                <Link
                                    to="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-3 py-3 text-sm font-medium text-foreground text-center rounded-lg hover:bg-muted"
                                >
                                    Log In
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-3 py-3 text-sm font-semibold text-center rounded-lg bg-primary"
                                    style={{ color: "var(--background)" }}
                                >
                                    Get Started
                                </Link>

                            </div>
                        )}

                    </div>
                </div>
            )}

        </nav>
    );
}