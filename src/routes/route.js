const express = require('express')
const app = express();
const router = express.Router();
const EnquiryController = require('../controllers/EnquiryController')
const ContactController = require('../controllers/ContactController')
const RegisterController = require('../auth/RegisterController')
const LoginController = require('../auth/LoginController')
const ForgetPasswordController = require('../auth/ForgetController')
const ResetPasswordController = require('../auth/ResetController')
const {
    verifyOTPController,
} = require("../auth/auth.controller");

router.get('/contact', ContactController.getAllContact)
router.post('/addContact', ContactController.addContact)

router.get('/enquiry', EnquiryController.getAllEnquiry)
router.post('/addEnquiry', EnquiryController.addEnquiry)

router.post('/register', RegisterController.register)
router.post('/login', LoginController.login)
router.post('/forget', ForgetPasswordController.forget);
router.post('/reset', ResetPasswordController.reset)


router.post('/verify-otp', verifyOTPController);



module.exports = router

