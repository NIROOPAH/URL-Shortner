import mongoose, { Document,Model,Schema } from "mongoose";
import { unique } from "next/dist/build/utils";

const urlSchema = new mongoose.Schema({
    originalUrl : {
        type : String,
        required : true,
        unique : true
    },
    shortenUrl : {
        type : String,
        required : true,
        unique :true
    }


},{
    timestamps : true
});

export interface Iurl extends Document {
    originalUrl : string,
    shortenUrl : string
}

const Url : Model<Iurl> = mongoose.models.url || mongoose.model<Iurl>('Url',urlSchema);

export default Url;