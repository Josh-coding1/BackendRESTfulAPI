const mongoose=require('mongoose');

const MemberSchema = mongoose.Schema(
    { 
    FirstName: {
        type: String,
        required: [true, "Please enter first name"],
    },
    LastName: {
        type: String,
        required: [true, "Please enter surname"],
    }
  
},
{
    timestamps: true,
}
);

const Member = mongoose.model("Member", MemberSchema);

module.exports = Member;