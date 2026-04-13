const mongoose = require("mongoose");


const tokenblacklistSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [ true, "Token is required to blacklist" ],
        unique: [ true, "Token is already blacklisted" ]
    }
}, {
    timestamps: true
})

tokenblacklistSchema.index({ createdAt: 1 }, {
    expireAfterSeconds: 60 * 60 * 24 * 3 
})

const tokenblacklistModel = mongoose.model("tokenblacklist", tokenblacklistSchema);

module.exports = tokenblacklistModel;