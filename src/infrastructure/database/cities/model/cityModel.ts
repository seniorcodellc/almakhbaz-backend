import mongoose, { Schema, Model } from "mongoose";
import cityEntity from "../entity/cityEntity.js";
import schemConfig from "../../../../shared/utils/schemConfig.js";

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
},schemConfig());

// A city name only has to be unique inside its governorate.
citySchema.index({ governorate: 1, name: 1 }, { unique: true });

const CityModel: Model<cityEntity> = mongoose.model("City", citySchema);

export default CityModel;
