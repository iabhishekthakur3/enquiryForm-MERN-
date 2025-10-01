const enquiryModel = require("../../models/enquiry.model");

let enquiryInsert = (req, res) => {
    let { name, email, phone, message } = req.body;
    let enquiry = new enquiryModel({
        name: name,
        email: email,
        phone: phone,
        message: message
    })
    enquiry.save().then(() => {
        res.send({ status: 1, message: "Data Saved" });
    }).catch((err) => {
        res.send({ status: 0, message: err });
    })
}

let enquiryList = async (req, res) => {
    let enquiry = await enquiryModel.find();
    res.send({ status: 1, enquiryList: enquiry });
}

let enquiryDelete = async (req, res) => {
    let enquiryId = req.params.id;
    let deletedEnquiry = await enquiryModel.deleteOne({ _id: enquiryId });
    res.send({ statue: 1, message: "Deleted", delRes: deletedEnquiry });
}

let enquirySingleRow = async (req, res) => {
    let eId = req.params.id;
    let enquiry = await enquiryModel.findOne({ _id: eId });
    res.send({ statue: 1, enquiry });
}

let enquiryUpdate = async (req, res) => {
    let enquiryId = req.params.id;
    let { name, email, phone, message } = req.body;
    let updateObj = {
        name: name,
        email: email,
        phone: phone,
        message: message
    }
    let updateRes = await enquiryModel.updateOne({ _id: enquiryId }, updateObj);
    res.send({statue:1, message:"Updated", updateRes:updateRes});
}

module.exports = { enquiryInsert, enquiryList, enquiryDelete, enquirySingleRow, enquiryUpdate }