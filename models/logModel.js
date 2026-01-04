const mongoose = require("mongoose");


const logsSchema = new mongoose.Schema({
    message: String,
    body: String
}, {
    timestamps: true
});


module.exports = mongoose.model("logs", logsSchema)