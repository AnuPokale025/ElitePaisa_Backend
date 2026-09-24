const mongoose = require ('mongoose');

const enquiryschema = new mongoose.Schema({

    name :{
        type: String
    },
    email:{
        type:String
    },
    phone:{
        type : Number
    },
    loan:{
        type: String,
        enum: ['PersonalLoan', 'HomeLoan','BusinessLoan','VehicleLoan','Educationloan']
    },
    message:{
        type : String
    },
    subject:{
        type : String
    }

},{timestamps:true})

module.exports = mongoose.model('Enquiry', enquiryschema)