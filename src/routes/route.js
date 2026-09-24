const express = require('express')
const app = express();
const router = express.Router();
const EnquiryController = require('../controllers/EnquiryController')
const ContactController = require('../controllers/ContactController')
const RegisterController = require('../auth/RegisterController')
const LoginController = require('../auth/LoginController')

router.get('/contact', ContactController.getAllContact)
router.post('/addContact', ContactController.addContact)

router.get('/enquiry', EnquiryController.getAllEnquiry)
router.post('/addEnquiry', EnquiryController.addEnquiry)

router.post('/register', RegisterController.register)
router.post('/login', LoginController.login)



module.exports = router

