import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CustomerDetails(){
    console.log("Inside customerDetails CustomerDetails function: ");
    const { id } = useParams();
    console.log(`id at customerDetails.jsx is: ${id}`);
    const [customer, setCustomer] = useState(null);

    useEffect(()=>{
        console.log(`Use Effect got triggered in customerDetails file and id is ${id}`);
        async function fetchCustomer() {
            const res=await fetch(`http://localhost:8080/api/customers/${id}`);
            const json = await res.json();

            if(json.success === 1){ 
                setCustomer(json.payload);
            }
        }
        fetchCustomer();
    }, [id]);

    console.log("Customer in CustomerDetails: ", customer);

    if(!customer) return <p className="p-6">Loading...</p>

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold mb-4">Customer Details</h1>
            
            <div className="bg-white shadow p-6 rounded border w-full max-w-md">
                <p><strong>ID:</strong>{customer.id}</p>
                <p><strong>Name:</strong>{customer.name}</p>
                <p><strong>Email:</strong>{customer.email}</p>
            </div>
            <button className="mt-4 px-2 py-2 bg-gray-600 text-white rounded hover:bg-gray-700" onClick={()=> history.back()}
            >Back</button>
        </div>
    );
}