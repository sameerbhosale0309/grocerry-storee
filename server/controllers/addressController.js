import Address from "../models/Address.js";

// Add address : /api/address/add
export const addAddress = async (req, res) => {
    try {
        await Address.create(req.body);
        res.json({ success: true, message: "Address added successfully" });
    } catch (error) {
        console.error(error.message);
        res.json({ success: false, message: error.message });
    }
};

// Get Address : /api/address/get
export const getAddress = async (req, res) => {
    try {
        const userId = req.query.userId; // ✅ FIXED: Read from query
        const addresses = await Address.find({ userId });
        res.json({ success: true, addresses });
    } catch (error) {
        console.error(error.message);
        res.json({ success: false, message: error.message });
    }
};
