import User from "../models/User.js";

//  Update User CartData : api/cart/update
export const updateCart = async (req, res) => {
    try {
        const { userId, cartItem } = req.body;

        if (!userId) {
            return res.json({ success: false, message: "User ID missing" });
        }

        await User.findByIdAndUpdate(userId, { cartItem });

        return res.json({ success: true, message: "Cart Updated" }); // ✅ fixed message
    } catch (error) {
        console.error("Update Cart Error:", error.message);
        return res.json({ success: false, message: error.message });
    }
};
