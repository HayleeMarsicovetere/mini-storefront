//Creating a map of products with unique ids and fitting into one of four categories
//the get function is used to allow other to request access to the API route and the return function loads the products in response
export async function GET(){
const products = [
    {id: 'p1', name: 'Tablet', price: 300, category: 'Electronics', stock: 8},
    {id: 'p2', name: 'Wireless Headphones', price: 150, category: 'Electronics', stock: 6},
    {id: 'p3', name: 'Smartwatch', price: 250, category: 'Electronics', stock: 4},
    {id: 'p4', name: 'Office Desk', price: 120, category: 'Furniture', stock: 0},
    {id: 'p5', name: 'Leather Sofa', price: 600, category: 'Furniture', stock: 6},
    {id: 'p6', name: 'Bookshelf', price: 60, category: 'Furniture', stock: 7},
    {id: 'p7', name: 'Crewneck Sweater', price: 120, category: 'Apparel', stock: 5},
    {id: 'p8', name: 'Mom Jeans', price: 70, category: 'Apparel', stock: 3},
    {id: 'p9', name: 'Short Shorts', price: 45, category: 'Apparel', stock: 1},
    {id: 'p10', name: 'Air Fryer', price: 50, category: 'Kitchen Appliances', stock: 2},
    {id: 'p11', name: 'Blender', price: 90, category: 'Kitchen Appliances', stock: 0},
    {id: 'p12', name: 'Coffee Maker', price: 100, category: 'Kitchen Appliances', stock: 4},
];
return Response.json(products);
}