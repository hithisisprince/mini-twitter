import mongoose from 'mongoose'

export default async function connectDB(params) {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log(`Database connected successfully! DB HOST: ${connectionInstance.connection.host}`);
    }
    catch (err) {
        console.log(`Database connection failed: ${err.message}`);
        process.exit(1);
    }
}