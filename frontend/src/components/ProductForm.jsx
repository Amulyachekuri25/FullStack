
import { useEffect } from "react";
import { useState } from "react";
import { createProduct, updateProduct } from "../services/product.service";

const initialState = {
    name: "",
    category: "",
    quantity: "",
};


export default function ProductForm({selectedProduct, setSelectedProduct, fetchProducts }) {
    const  [formData, setFormData]= useState(initialState);
    useEffect(()=> {
        //editing
        if(selectedProduct) {
            setFormData({
                name: selectedProduct.name,
                category: selectedProduct.category,
                quantity: selectedProduct.quantity,
            });
        } else {
            //adding new user
            setFormData(initialState);
        }
    }, [selectedProduct]);

    function handleChange(e){
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }




    async function handleSubmit(e){
        e.preventDefault();

        try {
            if(selectedProduct) {
                await updateProduct(selectedProduct._id, formData)
            } else {
                await createProduct(formData)
            }

            await fetchProducts();
            setFormData(initialState);
            setSelectedProduct(null);
        } catch (error){
            console.error(error);
        }
    }

    function handleCancel() {
        setFormData(initialState);
        setSelectedProduct(null);
    }

    return(
        <>
        <form onSubmit={handleSubmit} className=" bg-white p-4 mb-5">
            <div>
                <label> Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="border w-full p-2"
                />
            </div>
            <div className="mb-3">
                <label>Category</label>
                <input 
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="border w-full p-2"
                />
            </div>
            <div className="mb-3">
                <label>Quantity</label>
                <input 
                  type="number" 
                  name="quantity" 
                  value={formData.quantity} 
                  onChange={handleChange}
                  className="border w-full p-2"
                />
            </div>

            <div className="flex gap-2">
                <button type="submit" className="border px-4 py-2 hover:bg-gray-100">
                    {selectedProduct ? "Update Product" : "Create Product"}
                </button>
                {selectedProduct && (
                    <button 
                      type="button" 
                      className="border px-4 py-2 hover:bg-gray-100"
                      onClick={handleCancel}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    </>
    );
}