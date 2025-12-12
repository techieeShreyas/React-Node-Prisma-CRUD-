// import { useState } from 'react'
import CustomerTable from './components/CustomerTable';
import { Routes, Route } from "react-router-dom";
import { Home, CustomerDetails, CreateCustomer, UpdateCustomer, AllCustomers } from './pages';

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/all-customers' element={<AllCustomers />} />
      <Route path='/api/customers/:id'  element={<CustomerDetails />} />
      <Route path='/add-customer' element={<CreateCustomer />} />
      <Route path='/edit-customer/:id' element={<UpdateCustomer />} />
    </Routes>
    {/* <div className='p-6'>
      <h1 className='text-2xl font-semibold mb-4'>Customer Management</h1>
      <button onClick={fetchCustomers} className='px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700'>
        Load Customers
      </button>

      <CustomerTable customers={customers} />
    </div> */}
    </>
  );
}

export default App
