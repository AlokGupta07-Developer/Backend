const mongoose = require("mongoose")

const userSchema = new mongoose.Schema(
    {
        userName: {
            type: String,
            required: true,
            unique: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
            select: false
        }
    }, {timestamps: true}
)

userSchema.pre("save", function(next) {
    console.log("Please wait saving data into Database")

    next
})

userSchema.post("save", function(doc){
    console.log("user data successfully save into Database", doc.userName)
})

const userModel = mongoose.model("users", userSchema)

module.exports = userModel