import Contractor from "../models/Contractor.js";

// Add New Contractor (status = pending by default from schema)
export const addContractor = async (req, res) => {
  try {
    const data = req.body;

    // Prevent duplicate email
    const existing = await Contractor.findOne({ email: data.email });
    if (existing) {
      return res.status(400).json({ success: false, message: "Email already registered!" });
    }

    const contractor = new Contractor({
      ...data,
      licenseFile: req.files?.licenseFile?.[0]?.filename || "",
      photo: req.files?.photo?.[0]?.filename || "",
      // status: "pending" → already default in schema
    });

    await contractor.save();

    res.status(201).json({
      success: true,
      message: "Contractor registered successfully! Waiting for admin approval.",
      contractor
    });

  } catch (err) {
    console.error("Add contractor error:", err);
    res.status(500).json({ success: false, message: err.message || "Server error" });
  }
};

// Get Contractor by Email (for login/profile)
export const getContractorByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const contractor = await Contractor.findOne({ email }).select("-__v");

    if (!contractor) {
      return res.status(404).json({ success: false, message: "Contractor not found" });
    }

    res.json({ success: true, contractor });

  } catch (err) {
    console.error("Get contractor error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get All Approved Contractors (for public homepage)
export const getApprovedContractors = async (req, res) => {
  try {
    const contractors = await Contractor.find({ status: "approved" })
      .select("fullName contractorType category location experience photo licenseFile description")
      .sort({ createdAt: -1 });

      console.log(contractors);
      
    res.json({
      success: true,
      count: contractors.length,
      contractors
    });

  } catch (err) {
    console.error("Get approved contractors error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};