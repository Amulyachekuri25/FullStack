
import { useEffect, useState } from "react";
import ListCard from "../components/ListCard";
import { deleteUser, getUsersById, getUsers } from "../services/user.service";
import UserForm from "../components/UserForm";

export default function Users(){
    const [users,setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [isEditing, setisEditing] = useState(false);

    async function fetchUsers() {
        try{
            const response = await getUsers();
            setUsers(response.data.data);
        } catch (error) {
            console.log(error.message);
        }
    }

    async function handleDelete(id){
        try{
            await deleteUser(id);
            fetchUsers();
        }catch (error) {
            console.log(error.message);
        }
    }

    async function handleEdit(id){
        try{
            const response = await getUsersById(id);
            setSelectedUser(response.data.data);

        }catch(error){
            console.error(error);
        }
    }



    useEffect(()=>{
        fetchUsers();
    }, []);

    return (
        <>
        <div className="flex w-full h-screen justify-center items-center font-mono">
            <div className=" bg-gray-100 w-1/3 p-5 ">
                <div className=" text-center underline">Users List</div>
                <UserForm 
                selectedUser={selectedUser} 
                setSelectedUser={setSelectedUser} 
                fetchUsers={fetchUsers}
                />
                <div className="pt-5">
                    {/* {users.map((user) => (
                       <ListCard key={user._id} data = {user} onDelete={handleDelete} />
                    ))} */}

                    {users.length === 0 ? (
                        <div className="text-center">No Users Found</div>
                    ) : (
                        users.map((user)=> (
                            <ListCard 
                              key={user._id} 
                              data={user} 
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