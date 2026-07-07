import { useEffect, useState } from "react";
import OrderForm from "../components/OrderForm";
import OrderListCard from "../components/OrderListCard";

import {
    getOrders,
    deleteOrder,
    getOrderById
} from "../services/order.service";

export default function Order(){

    const [orders,setOrders]=useState([]);
    const [selectedOrder,setSelectedOrder]=useState(null);

    async function fetchOrders(){

        const response=await getOrders();

        setOrders(response.data.data);
    }

    async function handleDelete(id){

        await deleteOrder(id);

        fetchOrders();
    }

    async function handleEdit(id){

        const response=await getOrderById(id);

        setSelectedOrder(response.data.data);
    }

    useEffect(()=>{

        fetchOrders();

    },[]);

    return(

        <div className="flex w-full h-screen justify-center items-center font-mono">
    <div className="bg-gray-100 w-1/2 p-5 rounded h-[90vh]">

        <div className="text-center text-2xl font-bold mb-4">
            Order List
        </div>

        <OrderForm
            selectedOrder={selectedOrder}
            setSelectedOrder={setSelectedOrder}
            fetchOrders={fetchOrders}
        />

        {/* Scrollable List */}
        <div className="h-[45vh] overflow-y-auto pt-4">
            {orders.length === 0 ? (
                <div className="text-center">No Orders Found</div>
            ) : (
                orders.map((order) => (
                    <OrderListCard
                        key={order._id}
                        data={order}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                    />
                ))
            )}
        </div>

    </div>
</div>

    );

}