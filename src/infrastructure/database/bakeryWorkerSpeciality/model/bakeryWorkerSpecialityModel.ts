import mongoose, { Schema, Model } from "mongoose";
import bakeryWorkerSpecialityEntity from "../entity/bakeryWorkerSpecialityEntity.js";

const bakeryWorkerSpecialitySchema = new Schema<bakeryWorkerSpecialityEntity>({
    id: { type: String },
    bakeryType :{ type: mongoose.Schema.Types.ObjectId, ref: 'BakeryType', required: [true, "Bakery type is required"] },
    name: {
        type: String,
        required: [true, "Name is required"],
        unique: [true, "Name must be unique"]
    },
}, {
    timestamps: true,
    toJSON: {
        transform: (doc: any, ret: any) => {
            ret.id = ret._id.toString();
            delete ret._id;
            delete ret.__v;
        }
    }
});

const BakeryWorkerSpecialityModel: Model<bakeryWorkerSpecialityEntity> =
    mongoose.model("BakeryWorkerSpeciality", bakeryWorkerSpecialitySchema);

export default BakeryWorkerSpecialityModel;
