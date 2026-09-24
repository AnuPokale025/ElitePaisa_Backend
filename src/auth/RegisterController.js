const User = require('../modal/User');
const Admin = require('../modal/Admin');

const RegisterController = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;

        if (!name || !email || !phone || !password || !role) {
            return res.status(400).send({
                message: "All fields are required"
            });
        }

        const isUser =
            await User.findOne({ email }) ||
            await Admin.findOne({ email });

        if (isUser) {
            return res.status(400).send({
                message: "User already exists"
            });
        }

        let savedUser;

        if (role === 'admin') {
            savedUser = await new Admin({
                name,
                email,
                phone,
                password
            }).save();
        } else if (role === 'user') {
            savedUser = await new User({
                name,
                email,
                phone,
                password
            }).save();
        } else {
            return res.status(400).send({
                message: "Invalid role"
            });
        }

        const result = savedUser.toObject();
        delete result.password;

        return res.status(201).send({
            success: true,
            message: "Registration successful",
            result,
            role
        });

    } catch (error) {
        console.error("REGISTER ERROR:", error);

        return res.status(500).send({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    register: RegisterController
};