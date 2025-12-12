import { useState } from "react";
import { useParams } from "react-router-dom";
// import { useNavigate } from "react-router-dom";

export default function UpdateCustomer() {
  const {id} = useParams();
  console.log(id);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    // const navigate=useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();

    // convert to URL-encoded format
    const formBody=new URLSearchParams({
        name: name,
        email: email,
    });

    try{
        const response=await fetch(`http://localhost:8080/api/customers/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: formBody.toString(),
        });

            // Parse JSON
        const json = await response.json();
        
      // 1️⃣ Handle non-success HTTP status
    if (!response.ok) {
      alert(`Error: ${json.message || json.error || 'Unknown error'}`);
      return;  // stop here
    }

    // 3️⃣ Check backend success flag
    if (json.success !== 1) {
      alert(`Error: ${json.message || json.error}`);
      return;
    }

        //clear form
        setName("");
        setEmail("");

        alert("Customer record updated successfully!");
        // navigate("/");
    }
    catch(error){
        console.error("Error: ", error);
    }
  };

  return (
    <div className="flex justify-center mt-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white p-6 rounded shadow"
      >
        <h2 className="text-xl font-semibold mb-4">
          Update Customer
        </h2>

        {/* Name Input */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="Enter Name"
          />
        </div>

        {/* Email Input */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="Enter email"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
           Update Customer
        </button>
        <button className="mt-4 px-2 py-2 bg-gray-600 text-white rounded hover:bg-gray-700" onClick={()=> history.back()}
            >Back</button>
      </form>
    </div>
  );
}