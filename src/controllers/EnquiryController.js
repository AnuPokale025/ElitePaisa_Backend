const Enquiry = require ('../modal/Enquiry')

const getAllEnquiry = async(req, res)=>{
    try {
        const enquiry = await Enquiry.find();

        res.status(200).send({
            message : "All enquiry are listed"
        })
    } catch (error) {
        return res.status(500).send({message : "Enquiry not found",error})
    }
}

const addEnquiry = async(req, res)=>{
    try {
        const {name, email, phone, loan, subject, message } = req.body

        const enquiry = Enquiry({
            name,
            email,
            phone,
            loan,
            subject,
            message
        });

        const result = await enquiry.save();
        res.status(200).send({
            message : "Equiry is added",
            data : result
        })

    } catch (error) {
        return res.status(500).send({message : "Error in adding equiry",error})
    }
}


module.exports = {getAllEnquiry, addEnquiry}
