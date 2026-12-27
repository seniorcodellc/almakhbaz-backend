import mongoose, { Schema } from "mongoose";
import { BakeryOwnerEntity, BakeryAddressEntity, BakeryInfoEntity, BakeryEntity } from "../entity/bakeryEntity.js";
import schemConfig from "../../../../shared/utils/schemConfig.js";
const bakeryOwnerSchema = new Schema<BakeryOwnerEntity>({
    name: { type: String, required: [true, "Name is required"] },
    password: { type: String, required: [true, "Password is required"] },
    phone: { type: String, required: [true, "Phone is required"] },
},schemConfig());

const BakerAddressSchema = new Schema<BakeryAddressEntity>({
    governorate: { type: Schema.Types.ObjectId, ref: "Governorate", required: [true, "Governorate is required"] },
    city: { type: Schema.Types.ObjectId, ref: "City", required: [true, "City is required"] },
}, schemConfig());

      

const BakeryInfoSchema = new Schema<BakeryInfoEntity>({
    bakeryName: { type: String, required: [true, "Bakery name is required"] },
    bakeryType: { type: Schema.Types.ObjectId, ref: "BakeryType", required: [true, "Bakery type is required"] },
    bakeryImage: { type: String, required: [false, "Bakery image is not required"] },
}, schemConfig());

const BakerySchema = new Schema<BakeryEntity>({
    owner: { type: bakeryOwnerSchema, required: true },
    address: { type: BakerAddressSchema, required: true },
    info: { type: BakeryInfoSchema, required: true },
    type: { type: String, default: "Bakery" },
}, schemConfig({
    transform: (doc: any, ret: any) => {
        if (ret.owner) {
            delete ret.owner.password;
        }
        return ret;
    },
}));



const BakeryModel = mongoose.model<BakeryEntity>("Bakery", BakerySchema);
export default BakeryModel;  
