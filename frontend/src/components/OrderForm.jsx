import { useEffect, useState } from "react";
import { getUsers } from "../services/user.service";
import { getProducts } from "../services/product.service";
import { createOrder, updateOrder } from "../services/order.service";

const initialState = {
    user: "",
    product: "",
    quantity: 1,
};

export default function OrderForm({
    selectedOrder,
    setSelectedOrder,
    fetchOrders,
}) {
    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState(initialState);

    useEffect(() => {
        loadData();
    }, []);

    // Populate form when editing
    useEffect(() => {
        if (selectedOrder) {
            setFormData({
                user: selectedOrder.user._id,
                product: selectedOrder.products[0].product._id,
                quantity: selectedOrder.products[0].quantity,
            });
        } else {
            setFormData(initialState);
        }
    }, [selectedOrder]);

    async function loadData() {
        try {
            const userResponse = await getUsers();
            const productResponse = await getProducts();

            setUsers(userResponse.data.data);
            setProducts(productResponse.data.data);
        } catch (error) {
            console.error(error);
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const payload = {
                user: formData.user,
                products: [
                    {
                        product: formData.product,
                        quantity: Number(formData.quantity),
                    },
                ],
            };

            if (selectedOrder) {
                await updateOrder(selectedOrder._id, payload);
            } else {
                await createOrder(payload);
            }

            await fetchOrders();

            setFormData(initialState);
            setSelectedOrder(null);
        } catch (error) {
            console.error(error);
        }
    }

    function handleCancel() {
        setFormData(initialState);
        setSelectedOrder(null);
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 mb-5 rounded shadow">

            <div className="mb-3">
                <label className="block mb-1">User</label>

                <select
                    name="user"
                    value={formData.user}
                    onChange={handleChange}
                    className="border w-full p-2"
                    required
                >
                    <option value="">Select User</option>

                    {users.map((user) => (
                        <option key={user._id} value={user._id}>
                            {user.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="mb-3">
                <label className="block mb-1">Product</label>

                <select
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="border w-full p-2"
                    required
                >
                    <option value="">Select Product</option>

                    {products.map((product) => (
                        <option key={product._id} value={product._id}>
                            {product.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="mb-3">
                <label className="block mb-1">Quantity</label>

                <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="1"
                    className="border w-full p-2"
                    required
                />
            </div>

            <div className="flex gap-2">
                <button
                    type="submit"
                    className="border px-4 py-2 hover:bg-gray-100"
                >
                    {selectedOrder ? "Update Order" : "Create Order"}
                </button>

                {selectedOrder && (
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="border px-4 py-2 hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}