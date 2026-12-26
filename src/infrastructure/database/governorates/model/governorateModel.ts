import mongoose, { Schema, Model } from "mongoose";
import governorateEntity from "../entity/governorateEntity.js";

const governorateSchema = new Schema<governorateEntity>({
    id: { type: String },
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

const GovernorateModel: Model<governorateEntity> = mongoose.model("Governorate", governorateSchema);

export default GovernorateModel;
