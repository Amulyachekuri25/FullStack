export default function OrderListCard({data,onDelete,onEdit}){

return(

<div className="border p-4 mb-2">

<div>

Customer :

{data.user ? data.user.name : "User Deleted"}

</div>

<div>

Products

{

data.products.map(item=>(

<div key={item.product._id}>

{item.product ? item.product.name : "Product Deleted"}

-

Qty :

{item.quantity}

</div>

))

}

</div>

<button className="hover:text-blue-400 p-5" onClick={()=>onEdit(data._id)}>

Edit

</button>

<button className="hover:text-blue-400 p-5" onClick={()=>onDelete(data._id)}>

Delete

</button>

</div>

);

}