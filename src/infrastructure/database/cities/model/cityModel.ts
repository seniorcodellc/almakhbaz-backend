import mongoose, { Schema, Model } from "mongoose";
import cityEntity from "../entity/cityEntity.js";

const citySchema = new Schema<cityEntity>({
    id: { type: String },
    governorate: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Governorate",
        required: [true, "Governorate is required"],
        index: true
    },
    name: {
        type: String,
        required: [true, "Name is required"],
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

// A city name only has to be unique inside its governorate.
citySchema.index({ governorate: 1, name: 1 }, { unique: true });

const CityModel: Model<cityEntity> = mongoose.model("City", citySchema);

export default CityModel;
