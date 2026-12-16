
import { verifyToken, createClerkClient } from "@clerk/backend";
import User from "../models/User.js";

const clerkClient = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY,
});

const auth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Not authorized, no token",
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = await verifyToken(token, {
            secretKey: process.env.CLERK_SECRET_KEY,
        });

        // this will show us how Clerk sends the plan

        const clerkId = decoded.sub;

        const clerkUser = await clerkClient.users.getUser(clerkId);

        const email = clerkUser.emailAddresses.find(
            (item) => item.id === clerkUser.primaryEmailAddressId
        )?.emailAddress;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "User email not found",
            });
        }

        const name = [clerkUser.firstName, clerkUser.lastName]
            .filter(Boolean)
            .join(" ");

        // check if the user bought the Pro plan in Clerk
        const isProPlan =
            typeof decoded.pla === "string" && decoded.pla.includes("pro_plan");

        const user = await User.findOneAndUpdate(
            { clerkId },
            {
                $set: {
                    name,
                    email,
                    plan: isProPlan ? "pro" : "free",
                },
            },
            {
                returnDocument: "after",
                upsert: true,
                runValidators: true,
            }
        );

        req.user = user;
        req.userId = user._id;
        req.clerkId = clerkId;
        req.isPro = user.plan === "pro";

        next();
    } catch (error) {
        console.log("Auth middleware error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Not authorized, token failed",
        });
    }
};

export default auth;