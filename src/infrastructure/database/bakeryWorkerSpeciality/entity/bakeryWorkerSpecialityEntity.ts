import mongoose from "mongoose";

interface bakeryWorkerSpecialityEntity {
    id: mongoose.ObjectId,
    bakeryType: mongoose.ObjectId,
    name: String,
    
}

export default bakeryWorkerSpecialityEntity;
