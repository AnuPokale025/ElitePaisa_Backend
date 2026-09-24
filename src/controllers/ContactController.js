const Contact = require('../modal/Contact');

const getAllContact = async (req, res) => {
    try {
        const contacts = await Contact.find();

        res.status(200).json({
            message: "All contacts are listed",
            data: contacts
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const addContact = async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        const contact = new Contact({
            name,
            email,
            phone,
            subject,
            message
        });

        const result = await contact.save();

        res.status(201).json({
            message: "Contact is added successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { getAllContact, addContact };