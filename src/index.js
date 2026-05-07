import dotenv from "dotenv";

dotenv.config({
    path: "./.env",
});

const startServer = async () => {
    try {
        const { default: app } = await import("./app.js");
        const { default: connectDB } = await import("./config/database.js");
        await connectDB();

        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error("Error starting server:", error);
        process.exit(1);
    }
}

startServer();