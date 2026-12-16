import cron from "node-cron";
import KeywordTracking from "../models/KeywordTracking.js";
import { keywordTracking } from "../services/KeywordTrackingService.js";

export function startRankTrackingCron() {
    cron.schedule("0 6 * * 1", async () => {
        console.log("Starting daily rank tracking...");
        try {
            // const activeTrackings = await KeywordTracking.find({active: true})
            
            // new feature
            const proUsers = await User.find({ plan: "pro" }).select("_id");
            const proIds = proUsers.map((u) => u._id);
            const activeTrackings = await KeywordTracking.find({ autoTrack: true, userId: { $in: proIds } });

            for (const tracking of activeTrackings) {
                tracking.status = "checking";
                await tracking.save()

                const result = await keywordTracking(tracking)
                // Delay between checks to avoid rate limiting
                await new Promise((r) => setTimeout(r, 10000 + Math.random() * 5000))
            }
        } catch (error) {
            console.error("[CRON] Rank tracking cron error:", error.message);
        }
    })
    console.log("Rank tracking cron job scheduled");
}

// "0 6 * * 1" means every Monday at 6 AM. It runs once a week.