import mongoose from "mongoose";

interface OvenOwnerEntity{
    ovenImage: String,
    ovenName: String,
    ovenDescription: String,
    phone:String,
    name:String,
    address:String,
    ovenType:mongoose.ObjectId,
    

}