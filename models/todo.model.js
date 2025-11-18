    const {
    Schema,
    model
    } = require("mongoose");

    const MySchema = new Schema({
    todo: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    completed:{
        type:Boolean,
        default:false,
    }
    });

    const TodoModel = model("todo", MySchema)

    module.exports.TodoModel = TodoModel