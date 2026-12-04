import express from "express";
import User from "../models/User.js";

const router = express.Router();

export const createUser = async (req, res) => {

    try {

        const stud = await User.create(req.body);

        res.json({
            message: "Registered Successfully",
            data: stud
        });

    }
    catch (error) {

        res.json({
            message: error.message
        });

    }

};

export const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            email: email,
            password: password
        });

        if (!user) {
            return res.json({
                message: "Invalid Email or Password"
            });
        }

        res.json({
            message: "Login Successful",
            data: user
        });

    }
    catch (error) {

        res.json({
            message: error.message
        });

    }

};

export const getDoctors = async (req, res) => {

    try {

        const doctors = await User.find({
            role: "doctor"
        });

        res.json({
            message: "Doctor List",
            data: doctors
        });

    }
    catch (error) {

        res.json({
            message: error.message
        });

    }

};

export const getUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        res.json({
            message: "User Display",
            data: user
        });

    }
    catch (error) {

        res.json({
            message: error.message
        });

    }

};

router.post("/", createUser);

router.post("/login", loginUser);

router.get("/doctors", getDoctors);

router.get("/:id", getUser);

export default router;