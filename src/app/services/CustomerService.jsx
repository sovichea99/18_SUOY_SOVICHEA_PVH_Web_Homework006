const BASE_URL = "https://homework-api.noevchanmakara.site/api/v1";

export const getCustomers = async () => {
    const response = await fetch(`${BASE_URL}/customers`);  
    const result = await response.json();
    return result.payload; 
};
export const getCustomerById = async (id) => {
    const response = await fetch(`${BASE_URL}/customers/${id}`);  
    const result = await response.json();
    return result.payload; 
};
