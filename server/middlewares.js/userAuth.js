// import jwt from "jsonwebtoken";


// const userAuth = async (req, res, next) => {

//     const { token } = req.cookies;

//     if (!token) {
//         return res.json({ success: false, message: "Not authorized login again" });
//     }
//     try {
//         const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

//         if (decodedToken.id) {
//             //if (!req.body) req.body = {}; // Ensure body is initialized
//             req.body.userId = decodedToken.id;

//             next();
//         } else {
//             return res.json({ success: false, message: "Not authorized login again" });
//         }
//         next();

//     } catch (error) {
//         return res.json({ success: false, message: error.message })
//     }
// }

// export default userAuth;

import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
    const { token } = req.cookies;

    if (!token) {
        return res.status(401).json({ success: false, message: "Not authorized, please log in again" });
    }

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        if (!decodedToken.id) {
            return res.status(401).json({ success: false, message: "Invalid token" });
        }

        req.body = req.body || {};
        req.body.userId = decodedToken.id;
        next();

    } catch (error) {
        return res.status(401).json({ success: false, message: error.message });
    }
};

export default userAuth;
