import mongoose from "mongoose";

const RoleSchema = new mongoose.Schema({
    name: { 
        type: String,
        required: true,
        unique: true 
    },
    permissions: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Permission" 
    }],
});

export default mongoose.model("Role", RoleSchema);
