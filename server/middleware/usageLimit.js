import User from '../models/User.js'

export const LIMITS = { analyses: 5, keywords: 3 };

const FIELDS = {
    analyses: { count: "analysisCount", date: "lastAnalysisDate" },
    keywords: { count: "keywordCount", date: "lastKeywordDate" },
};

// Midnight UTC (5:30 AM IST)
// const startOfToday = () => {
//     const d = new Date();
//     d.setUTCHours(0, 0, 0, 0);
//     return d;
// };

// Midnight India time (IST is UTC + 5:30)
const IST_OFFSET = 5.5 * 60 * 60 * 1000;

const startOfToday = () => {
    const d = new Date(Date.now() + IST_OFFSET);
    d.setUTCHours(0, 0, 0, 0);
    return new Date(d.getTime() - IST_OFFSET);
};

// How many used today (0 if the last use was on an earlier day)
export const getUsage = (user, type) => {
    const f = FIELDS[type];
    return user[f.date] && user[f.date] >= startOfToday() ? user[f.count] : 0;
};

const createLimit = (type, message) => async (req, res, next) => {
    try {
        if (req.isPro) return next(); // Pro = unlimited

                console.log("LIMIT CHECK:", type);
        console.log("USER ID:", req.userId);
        console.log("IS PRO:", req.isPro);


        const f = FIELDS[type];
        const limit = LIMITS[type];
        const today = startOfToday();

        // 1) New day: reset the counter
        await User.updateOne(
            { _id: req.userId, $or: [{ [f.date]: null }, { [f.date]: { $lt: today } }] },
            { $set: { [f.count]: 0, [f.date]: new Date() } }
        );

        // 2) Use one, only if under the limit (atomic)
        const updated = await User.findOneAndUpdate(
            { _id: req.userId, [f.count]: { $lt: limit } },
            { $inc: { [f.count]: 1 }, $set: { [f.date]: new Date() } },
            // { new: true }
            { returnDocument: "after" }
        );

        // console.log("UPDATED USER:", updated);

        // if (updated) {
        //     console.log("ANALYSIS COUNT:", updated.analysisCount);
        //     console.log("LAST ANALYSIS DATE:", updated.lastAnalysisDate);
        // }

        if (!updated) {
            return res.status(429).json({
                success: false,
                code: "LIMIT_REACHED",
                type,
                message,
            });
        }
        next();
    } catch (error) {
        console.log("Usage limit error : ", error.message);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

export const checkAnalysisLimit = createLimit(
    "analyses",
    `You've used all ${LIMITS.analyses} free searches today. Upgrade to Pro for unlimited searches.`
);

export const checkKeywordLimit = createLimit(
    "keywords",
    `You've used all ${LIMITS.keywords} free keyword checks today. Upgrade to Pro for unlimited keyword tracking.`
);