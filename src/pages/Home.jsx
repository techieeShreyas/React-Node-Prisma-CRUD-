import { useNavigate } from "react-router-dom";

export default function Home(){
    const navigate=useNavigate();

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold mb-4">Customer Management</h1>
            <button onClick={() => navigate("/all-customers")} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Load Customers</button>
            <br />

            <button onClick= {() => navigate("/add-customer")} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Create Customers</button>
        </div>
    );
}