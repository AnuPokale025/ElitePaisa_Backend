const User = require('../modal/User');
const Admin = require('../modal/Admin');
const bcrypt = require('bcrypt');
const Jwt = require('jsonwebtoken');

const LoginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).send({
                success: false,
                message: "Email and Password are required"
            });
        }

        let account = await Admin.findOne({ email });
        let role;

        if (account) {
            role = "admin";
        } else {
            account = await User.findOne({ email });

            if (account) {
                role = "user";
            }
        }

        if (!account) {
            return res.status(404).send({
                success: false,
                message: "Account not found"
            });
        }

        const match = await bcrypt.compare(
            password,
            account.password
        );

        if (!match) {
            return res.status(401).send({
                success: false,
                message: "Invalid password"
            });
        }

        if (!process.env.SECRET_KEY) {
            throw new Error("SECRET_KEY is missing in .env");
        }

        const token = Jwt.sign(
            {
                id: account._id,
                role
            },
            process.env.SECRET_KEY,
            {
                expiresIn: "2h"
            }
        );

        const userData = account.toObject();
        delete userData.password;

        return res.status(200).send({
            success: true,
            message: "Login successful",
            account: userData,
            role,
            token
        });

    } catch (error) {
        console.log("LOGIN ERROR:", error);

        return res.status(500).send({
            success: false,
            message: error.message
        });
    }
};

module.exports = { login: LoginController };