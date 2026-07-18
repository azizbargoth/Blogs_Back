const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const validator = require('validator');
const { string } = require('joi');

require('dotenv').config();
const saltRounds=process.env.BYCRPT_SALT_ROUNDS || 10;
// ─── Password strength regex ────────────────────────────────────────────────
// Requires at least one lowercase, uppercase, digit, and special character
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/;

const Schema  = mongoose.Schema;

const userSchema = new Schema({
    
    username: {
        type: String,
        required: [true, "Username modle is required"],
        trim: true,
        minlength: [3, "Username must be at least 3 characters"],
        maxlength: [30, "Username cannot exceed 30 characters"],
        match: [
            /^[a-zA-Z0-9_]+$/,
            "Username may only contain letters, numbers, and underscores",
        ],
        },

        name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"],
        maxlength: [50, "Name cannot exceed 50 characters"],
        },

        // ── Contact ───────────────────────────────────────────────────────────────
        email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        validate: {
            validator: (val) => validator.isEmail(val),
            message: "Email is invalid",
        },
        },

        // ── Security ──────────────────────────────────────────────────────────────
        password: {
        type: String,
        required: [true, "Password is required"],
        trim: true,
        minlength: [8, "Password must be at least 8 characters"],
        // select: false, // Never returned in queries by default
        validate: {
            validator(value) {
            return PASSWORD_REGEX.test(value);
            },
            message:
            "Password must include uppercase, lowercase, a number, and a special character (!@#$%^&*)",
        },
        },

        // ── Profile ───────────────────────────────────────────────────────────────
        age: {
        type: Number,
        default: 18,
        validate: {
            validator: (val) => Number.isInteger(val) && val > 0,
            message: "Age must be a positive whole number",
        },
        },

        role: {
        type: String,
        enum: ["User", "Admin","Guest","Manager","Employee"],
        default: "user",
        },

        avatar: {
        type: String,
        default: "",
        },
    isActive: {
        type: Boolean,
        default: false,
        },
        isVerified: {
        type: Boolean,
        default: false,
        },
        // ── Tokens ────────────────────────────────────────────────────────────────
        tokens:[{
            type:String,
            expires:"2d",
            trim:true
        }],
        refreshToken: {
        type: String,
        //select: true,
        },   
        },
        {
            timestamps: true, // adds createdAt + updatedAt
        }
    
);

userSchema.pre("save", async function () {
    try { 
        if (!this.isModified("password")) return ;
        const salt = await bcrypt.genSalt(parseInt(saltRounds));
        this.password = await bcrypt.hash(this.password, salt);
       return
    } catch (err) {
        throw (err);
    }
});
userSchema.methods.toPublicJSON = function () {
    const { _id, username, name, email, age, role, avatar } = this.toObject();
    return { id: _id, username, name, email, age, role, avatar };
}
const User = mongoose.model('User',userSchema);
module.exports = User;