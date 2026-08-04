const mongoose=require('mongoose');

const ClassInfoSchema = mongoose.Schema(
    { 
    UserID: {
        type: Number,
        required: [true, ""],
        default: 0
    },
  
    ClassID: {
        type: Number,
        required: [true, ""],
    }
},
{
    timestamps: true,
}
);

const classInfo = mongoose.model("classInfo", ClassInfoSchema);

module.exports = classInfo;