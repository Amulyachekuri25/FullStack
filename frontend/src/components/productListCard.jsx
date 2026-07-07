export default function ListCard({ data, onDelete, onEdit}) {
    return(
        <>
          <div className="flex justify-between items-center px-2 py-4 bg-white mb-2 
          rounded">
            <div>
                <div className="font-semibold">{data.name}</div>
                <div className="text-sm text-gray-400">{data.category}</div>
                <div className="text-sm">{data.quantity}</div>
            </div>
            <div className="flex gap-2">
                <button className="border border-gray-200 px-4 py-2 hover:bg-gray-100
                 hover:cursor-pointer" onClick={()=>onEdit(data._id)}>Edit</button>
                <button onClick={()=>onDelete(data._id)}>Delete</button>
            </div>
          </div>
        </>
    );
}





















































// import { deleteUser } from "../services/user.service";

// export default function ListCard({data, onDelete, onEdit }){
//     function handleDeleteClick(){
//         onDelete(data._id);
//     }

//     return(
//         <>
//         <div className=" flex justify-between px-2 py-4 bg-gray-50 mb-1">
//             <div>{data.name}</div>
//             <div className="flex gap-2">
//                 <button className="hover:cursor-pointer border-gray-200 border-2 px-4 py-2">
//                     Edit
//                 </button>
//                 <button className="hover:cursor-pointer border-gray-200 border-2 px-4 py-2"
//                 onClick={handleDeleteClick}
//                 >
//                     Delete
//                 </button>
//             </div>
//         </div>
//         </>
//     );
// }