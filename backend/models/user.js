import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    passwordHash: { 
        type: String, 
        required: true 
    },
    roles: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Role" 
    }],
    isAdmin: { 
        type: Boolean, 
        default: false 
    },
});

export default mongoose.model("User", UserSchema);
