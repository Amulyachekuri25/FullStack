
import { useEffect, useState } from "react";
import ListCard from "../components/productListCard";
import { deleteProduct, getProductById, getProducts } from "../services/product.service";
import ProductForm from "../components/ProductForm";

export default function Products(){
    const [products,setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isEditing, setisEditing] = useState(false);

    async function fetchProducts() {
        try{
            const response = await getProducts();
            setProducts(response.data.data);
        } catch (error) {
            console.log(error.message);
        }
    }

    async function handleDelete(id){
        try{
            await deleteProduct(id);
            fetchProducts();
        }catch (error) {
            console.log(error.message);
        }
    }

    async function handleEdit(id){
        try{
            const response = await getProductById(id);
            setSelectedProduct(response.data.data);

        }catch(error){
            console.error(error);
        }
    }



    useEffect(()=>{
        fetchProducts();
    }, []);

    return (
        <>
        <div className="flex w-full h-screen justify-center items-center font-mono">
            <div className=" bg-gray-100 w-1/3 p-5 ">
                <div className=" text-center underline">Products List</div>
                <ProductForm 
                selectedProduct={selectedProduct} 
                setSelectedProduct={setSelectedProduct} 
                fetchProducts={fetchProducts}
                />
                <div className="h-[45vh] overflow-y-auto pt-4">
                    {/* {users.map((user) => (
                       <ListCard key={user._id} data = {user} onDelete={handleDelete} />
                    ))} */}

                    {products.length === 0 ? (
                        <div className="text-center">No Products Found</div>
                    ) : (
                        products.map((product)=> (
                            <ListCard 
                              key={product._id} 
                              data={product} 
                              onDelete={handleDelete} 
                              onEdit={handleEdit}
                            />
                        ))
                    )}
                </div>
            </div>     
        </div>
        </>
    );
}