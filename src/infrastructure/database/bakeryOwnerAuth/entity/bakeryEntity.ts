import mongoose from "mongoose";

export interface BakeryAddressEntity{
    governorate: mongoose.Types.ObjectId;
    city: mongoose.Types.ObjectId;
    street: string;
    buildingNumber: string;
}
export interface BakeryInfoEntity{ 
    bakeryName: String;
    bakeryType: mongoose.Types.ObjectId;
    bakeryImage: String;
}
export interface BakeryOwnerEntity {
    name: string;
    password: string;
    phone: string;
}
export interface BakeryEntity {
    owner: BakeryOwnerEntity;
    address: BakeryAddressEntity;
    info: BakeryInfoEntity;
    type?: string;
}