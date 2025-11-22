import mongoose from "mongoose";

const contractorSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  email: String,
  category: String,
  location: String,
  contractorType: String,
  licenseNumber: String,
  aadhaar: String,
  experience: Number,
  description: String,
  isVerified: Boolean,
  licenseFile: String,
  photo: String,

  // ⭐ NEW FIELD: Status with default "pending"
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"], // fakt hech 3 values allow karaycha asel tar
    default: "pending" // jevha new contractor add hoil tevha automatic pending
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Contractor", contractorSchema);