import mogoose from "mongoose";

const messageSchema = new mogoose.Schema({
    conversationId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"conversation"
    },
    role:{
        type:String,
        enum:["user","assistant"],
        required:true
    },
    content:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

export const Message = mogoose.model("Message",messageSchema)