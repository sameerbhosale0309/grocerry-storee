import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import toast from "react-hot-toast";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

const AppContext = createContext();

const AppContextProvider = ({ children }) => {
    const currency = import.meta.env.VITE_CURRENCY || "₹";
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [isSeller, setIsSeller] = useState(false);
    const [showUserLogin, setshowUserLogin] = useState(false);
    const [products, setproducts] = useState([]);
    const [cartItem, setCartIteme] = useState({});
    const [searchQuery, setSearchQuery] = useState({});

    const fetchSeller = async () => {
        try {
            const { data } = await axios.get('/api/seller/is-auth');
            setIsSeller(data.success);
        } catch {
            setIsSeller(false);
        }
    };

    const fetchUser = async () => {
        try {
            const { data } = await axios.get('/api/user/is-auth');
            if (data.success) {
                setUser(data.user);
                setCartIteme(data.user.cartItem || {}); // ✅ fallback to empty object
            }
        } catch {
            setUser(null);
        }
    };

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get('/api/product/list');
            if (data.success) {
                setproducts(data.products);
            } else {
                toast.error(data.message);
            }
        } catch {
            toast.error("Failed to fetch products");
        }
    };

    const syncCartToBackend = (cartData) => {
        if (user?._id) {
            axios.post('/api/cart/update', {
                userId: user._id,
                cartItem: cartData
            }).catch((err) => {
                console.error("Cart sync failed:", err.message);
            });
        }
    };

    const addToCart = (itemId) => {
        let cartData = structuredClone(cartItem || {}); // ✅ safe clone
        cartData[itemId] = (cartData[itemId] || 0) + 1;
        setCartIteme(cartData);
        toast.success("Added to Cart");
        syncCartToBackend(cartData); // ✅ sync with DB
    };

    const updateCartItem = (itemId, quantity) => {
        let cartData = structuredClone(cartItem || {});
        cartData[itemId] = quantity;
        setCartIteme(cartData);
        toast.success("Cart Updated!");
        syncCartToBackend(cartData);
    };

    const removeFromCart = (itemId) => {
        let cartData = structuredClone(cartItem || {});
        if (cartData[itemId]) {
            cartData[itemId] -= 1;
            if (cartData[itemId] === 0) delete cartData[itemId];
        }
        setCartIteme(cartData);
        toast.success("Removed From Cart!");
        syncCartToBackend(cartData);
    };

    const getCartCount = () => {
        let totalCount = 0;
        for (const item in cartItem) totalCount += cartItem[item];
        return totalCount;
    };

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const itemId in cartItem) {
            const itemInfo = products.find((product) => product._id === itemId);
            if (itemInfo && cartItem[itemId] > 0) {
                totalAmount += itemInfo.offerPrice * cartItem[itemId];
            }
        }
        return Math.floor(totalAmount * 100) / 100;
    };

    useEffect(() => {
        fetchUser();
        fetchSeller();
        fetchProducts();
    }, []);


   useEffect(() => {
    const updateCart = async () => {
        try {
            const { data } = await axios.post('/api/cart/update', {
                userId: user._id,         // ✅ send userId
                cartItem
            });
            if (!data.success) {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    if (user) updateCart();
}, [cartItem]);


    const value = {
        navigate,
        user,
        setUser,
        setIsSeller,
        isSeller,
        showUserLogin,
        setshowUserLogin,
        products,
        currency,
        addToCart,
        updateCartItem,
        removeFromCart,
        cartItem,
        searchQuery,
        setSearchQuery,
        getCartAmount,
        getCartCount,
        axios,
        fetchProducts,
        setCartIteme
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

const useAppContext = () => useContext(AppContext);

export { AppContextProvider, useAppContext, AppContext };
