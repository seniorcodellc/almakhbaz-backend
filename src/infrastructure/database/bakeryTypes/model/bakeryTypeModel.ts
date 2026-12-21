import mongoose, { Schema,Model } from "mongoose";
import bakeryTypeEntity from "../entity/bakeryTypeEntity.js"
const bakeryTypeSchema = new Schema<bakeryTypeEntity>({
    id:{ type: String},
    name: 
    {
        type: String, required: [true, "Name is required"],
        unique: [true, "Name must be unique"]
    },
    
},{
    timestamps: true,
    toJSON:{
        transform: (doc: any, ret: any) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
    }
    }
});
const BakeryTypeModel: Model<bakeryTypeEntity> = mongoose.model("BakeryType", bakeryTypeSchema);
export default BakeryTypeModel;