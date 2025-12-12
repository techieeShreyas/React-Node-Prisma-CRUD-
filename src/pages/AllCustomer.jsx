import { useEffect, useState } from "react";
import { CustomerTable } from "../components";
import { useNavigate } from "react-router-dom";

export default function Home(){
    const navigate=useNavigate();
    const [customers, setCustomers] = useState([]);

    const fetchCustomers = async () => {
        const res=await fetch("http://localhost:8080/api/customers");
        const json = await res.json();

        if (json.success === 1) setCustomers(json.payload);
    };

    useEffect(() => {
  const load = async () => {
    await fetchCustomers();   // ✅ safe, async wrapped
  };
  load();
}, []);

return (
        <div className="p-6">
            <CustomerTable customers={customers} />

            <button onClick= {() => navigate("/")} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">back</button>
        </div>
    );
}