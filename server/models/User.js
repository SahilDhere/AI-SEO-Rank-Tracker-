import mongoose from "mongoose";

// const userSchema = mongoose.Schema({
//     name: { type: String, required: true, trim: true },
//     email: { type: String, required: true, unique: true, lowercase: true, trim: true },
//     password: { type: String, required: true },
//     plan: { type: String, enum: ["free", "pro"], default: "free" },
//     analysisCount: { type: Number, default: 0 },
//     lastAnalysisDate: { type: Date, default: null },
// }, { timestamps: true })

// const User = mongoose.model("User", userSchema);

// export default User;

// new feature
 const userSchema = new mongoose.Schema({
    clerkId: { type: String, required: true, unique: true },
    name: { type: String, default: "", trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    plan: { type: String, enum: ["free", "pro"], default: "free" },

    // Feature 1: website analyses
    analysisCount: { type: Number, default: 0 },
    lastAnalysisDate: { type: Date, default: null },

    // Feature 2: keyword checks
    keywordCount: { type: Number, default: 0 },
    lastKeywordDate: { type: Date, default: null },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;
