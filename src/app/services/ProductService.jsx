const BASE_URL = "https://homework-api.noevchanmakara.site/api/v1";

export const getProducts = async () => {
    const response = await fetch(`${BASE_URL}/products`);  
    const result = await response.json();
    return result.payload; 
};
export const getProductById = async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`);  
    const result = await response.json();
    return result.payload; 
};