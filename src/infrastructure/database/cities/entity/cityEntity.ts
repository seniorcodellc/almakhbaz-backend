import mongoose from "mongoose";

interface cityEntity {
    id: mongoose.ObjectId,
    governorate: mongoose.ObjectId,
    name: String,
}

export default cityEntity;
