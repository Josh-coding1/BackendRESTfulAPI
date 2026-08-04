const mongoose=require('mongoose');

const ClassSchema = mongoose.Schema(
    { 
    ID: {
        type: Number,
        required: [true, "12"],
        default: 0
    },
  
    ClassName: {
        type: String,
        required: [true, "Yoga"],
    },
    ClassDay: {
        type: String,
        required: [true, "Saturday"],
    },
    ClassLength: {
        type: Number,
        required: [true,""],
        default: 1
    },
    Price: {
        type: Number,
        required: [true, ""],
        default: 10
    },

    MemberAmount: {
        type: Number,
        required: [true, ""],
        default: 0
    }
},
{
    timestamps: true,
}
);

const Class = mongoose.model("Class", MemberSchema);

module.exports = Class;