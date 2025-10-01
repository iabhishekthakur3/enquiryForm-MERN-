import axios from "axios";
import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";

const Enquiry = () => {
  let [enquiryList, setEnquiryList] = useState([]);
  let [formData, setformData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    _id: ""
  });

  let deleteRow = (delId) => {
    axios.delete(`http://localhost:8020/api/website/enquiry/delete/${delId}`).then((res) => {
      toast.success("Enquiry Deleted Successfully");
      getAllenquiry();
    })
  }

  useEffect(() => {
    getAllenquiry();
  }, []);

  let saveEnquiry = (e) => {
    e.preventDefault();

    if (formData._id) {
      axios.put(`http://localhost:8020/api/website/enquiry/update/${formData._id}`, formData).then((res) => {
        toast.success("Enquiry Updated Successfully");
        setformData({
          name: "",
          email: "",
          phone: "",
          message: "",
          _id:""
        });
        getAllenquiry();
      });
    } else {
      axios.post("http://localhost:8020/api/website/enquiry/insert", formData)
        .then((res) => {
          toast.success("Enquiry Saved Successfully");
          setformData({
            name: "",
            email: "",
            phone: "",
            message: ""
          });
          getAllenquiry();
        });
    }
  };

  let getAllenquiry = () => {
    axios
      .get("http://localhost:8020/api/website/enquiry/view")
      .then((res) => res.data)
      .then((finalData) => {
        if (finalData.status) {
          setEnquiryList(finalData.enquiryList);
        }
      });
  };

  let getValue = (e) => {
    let inputName = e.target.name;
    let inputValue = e.target.value;
    let oldData = { ...formData };
    oldData[inputName] = inputValue;
    setformData(oldData);
  };

  let editRow = (editId) => {
    axios.get(`http://localhost:8020/api/website/enquiry/single/${editId}`).then((res) => {
      let data = res.data;
      setformData(data.enquiry);
    })
  }

  return (
    <div>
      <ToastContainer />
      <h1 className="text-[40px] text-center py-6 font-bold">User Enquiry</h1>

      <div className="grid grid-cols-[30%_auto] gap-8 px-8">
        {/* Enquiry Form */}
        <form
          onSubmit={saveEnquiry}
          className="w-full bg-gray-100 shadow-md rounded-2xl p-6"
        >
          <h2 className="text-lg font-bold mb-4">Enquiry Form</h2>

          {/* Name */}
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-gray-700 font-semibold mb-2"
            >
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={getValue}
              placeholder="Enter Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-gray-700 font-semibold mb-2"
            >
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={getValue}
              placeholder="Enter Your Email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none"
            />
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label
              htmlFor="phone"
              className="block text-gray-700 font-semibold mb-2"
            >
              Your Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={getValue}
              placeholder="Enter Your Phone"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none"
            />
          </div>

          {/* Message */}
          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-gray-700 font-semibold mb-2"
            >
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={getValue}
              placeholder="Message..."
              rows="4"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-lg"
          >
            {formData._id ? 'Update' : 'Save'}
          </button>
        </form>

        {/* Enquiry List Table */}
        <div>
          <h2 className="text-lg font-bold mb-4">Enquiry List</h2>
          <table className="w-full border border-gray-300 text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-2 border">SR NO</th>
                <th className="px-4 py-2 border">NAME</th>
                <th className="px-4 py-2 border">EMAIL</th>
                <th className="px-4 py-2 border">PHONE</th>
                <th className="px-4 py-2 border">MESSAGE</th>
                <th className="px-4 py-2 border">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {enquiryList.length > 0 ? (
                enquiryList.map((item, index) => (
                  <tr key={item._id || index}>
                    <td className="px-4 py-2 border">{index + 1}</td>
                    <td className="px-4 py-2 border">{item.name}</td>
                    <td className="px-4 py-2 border">{item.email}</td>
                    <td className="px-4 py-2 border">{item.phone}</td>
                    <td className="px-4 py-2 border">{item.message}</td>
                    <td className="px-4 py-2 border space-x-2">
                      <button onClick={() => editRow(item._id)} className="text-blue-600 hover:underline">
                        Edit
                      </button>
                      <button onClick={() => deleteRow(item._id)} className="text-red-600 hover:underline">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center px-4 py-4 border text-gray-500"
                  >
                    No enquiries found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Enquiry;