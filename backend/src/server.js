const mongoose = require("mongoose");
const app = require("./app");
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/mern_test";

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log("Mongo Connected");
    app.listen(PORT, () => {
        console.log("Server running on " + PORT);
    });
}).catch(err => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
});
