import { useNavigate } from "react-router-dom";

export default function CustomerTable({ customers }){
    const navigate = useNavigate();

    if(!customers || customers.length === 0){
        return <p className="text-gray-500 mt-4">No customer data available.</p>;
    }

    return (
        <div className="p-10 bg-gray-50 min-h-screen">
  <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">

    {/* HEADER */}
    <table className="min-w-full text-sm">
      <thead className="bg-orange-50 text-orange-600">
        <tr>
          <th className="px-6 py-4 text-left font-semibold">Queue</th>
          <th className="px-6 py-4 text-left font-semibold">ID</th>
          <th className="px-6 py-4 text-left font-semibold">Name</th>
          <th className="px-6 py-4 text-left font-semibold">Email</th>
          <th className="px-6 py-4 text-left font-semibold">Actions</th>
        </tr>
      </thead>

      {/* BODY */}
      <tbody className="divide-y divide-gray-200">
        {customers.map((c) => (
          <tr
            key={c.id}
            onClick={() => navigate(`/api/customers/${c.id}`)}
            className="cursor-pointer transition"
          >
            {/* CHECKBOX + DROPDOWN*/}
            <td className="px-6 py-4 relative">

            {/* CHECKBOX */}
              <input
                type="checkbox"
                className="h-4 w-4 text-orange-500 rounded cursor-pointer"
                onClick={(e) => e.stopPropagation()} // prevent row click
                // focus:ring-orange-400
              />
            </td>

            {/* ID */}
            <td className="px-6 py-4 font-medium text-gray-900 hover:bg-gray-50">
              {c.id}
            </td>

            {/* NAME */}
            <td className="px-6 py-4 text-gray-800 hover:bg-gray-50">
              {c.name}
            </td>

            {/* EMAIL WITH UNDERLINE EFFECT */}
            <td className="px-6 py-4 text-gray-700 underline decoration-gray-300 hover:text-blue-600 hover:decoration-blue-300 transition hover:bg-gray-50">
              {c.email}
            </td>

            {/* ACTION MENU */}
            <td className="px-6 py-4 text-gray-500 text-xl font-bold relative group">
              ⋯
              {/* DROPDOWN MENU */}
              <div className="absolute left-8 top-0 bg-white shadow-lg border border-gray-200 rounded-md py-1 w-24 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition z-20">
                <button onClick={(e) => {e.stopPropagation(); 
                    navigate(`/edit-customer/${c.id}`)} }className="block w-full text-left px-3 py-1 hover:bg-gray-100">Edit</button>

                <button onClick={(e) => {e.stopPropagation(); 
                    navigate(`/delete/${c.id}`)} } className="block w-full text-left px-3 py-1 hover:bg-gray-100 text-red-600">Delete</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>

    </table>
  </div>
</div>
    );
}