const mongoose = require('mongoose');
const bcrypt = require('bcrypt')

const UserSchema = new mongoose.Schema({
    name: {
        type: String,

    },
    email: {
        type: String
    },
    phone: {
        type: Number
    },
    password : {
        type : String
    },
    role:{
        type: String,
        default: 'user'
    }

}, { timestamps: true });

UserSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
})

module.exports = mongoose.model('User', UserSchema);

