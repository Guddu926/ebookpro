import { model, Schema } from "mongoose"

const schema = new Schema({


},{timestamps: true})

const WapModel = model("Wap", schema);

export default WapModel;