
import { getCustomers } from "../../services/CustomerService"; 

import CustomerList from "../../components/CustomerList";

export default async function CustomersPage() {
  const customers = await getCustomers();

  return (
    <div className="p-2 min-h-screen font-sans">
      <CustomerList customers={customers}/>
    </div>
  );
}