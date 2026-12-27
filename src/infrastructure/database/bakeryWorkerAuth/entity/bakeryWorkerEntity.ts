import mongoose from "mongoose";

export interface BakeryWorkerAddressEntity{ 
    governorate: mongoose.Types.ObjectId;
    city: mongoose.Types.ObjectId;
    street: string;
}
export interface BakeryWorkerInfoEntity {
    name: string;
    phone: string;
    password: string;
    image?: string;
    nationalIdFront: string;
    nationalIdBack: string;
    specialization: mongoose.Types.ObjectId[];
}
export interface BakeryWorkerEntity {
    info: BakeryWorkerInfoEntity;
    workerAddress: BakeryWorkerAddressEntity;
    type?: string;
}
