
import { useEffect } from "react";
import { useState } from "react";
import { createUsers, updateUser } from "../services/user.service";

const initialState = {
    name: "",
    email: "",
    age: "",
};


export default function UserForm({selectedUser, setSelectedUser, fetchUsers }) {
    const  [formData, setFormData]= useState(initialState);
    useEffect(()=> {
        //editing
        if(selectedUser) {
            setFormData({
                name: selectedUser.name,
                email: selectedUser.email,
                age: selectedUser.age,
            });
        } else {
            //adding new user
            setFormData(initialState);
        }
    }, [selectedUser]);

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
            if(selectedUser) {
                await updateUser(selectedUser._id, formData)
            } else {
                await createUsers(formData)
            }

            await fetchUsers();
            setFormData(initialState);
            setSelectedUser(null);
        } catch (error){
            console.error(error);
        }
    }

    function handleCancel() {
        setFormData(initialState);
        setSelectedUser(null);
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
                <label>Email</label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="border w-full p-2"
                />
            </div>
            <div className="mb-3">
                <label>Age</label>
                <input 
                  type="number" 
                  name="age" 
                  value={formData.age} 
                  onChange={handleChange}
                  className="border w-full p-2"
                />
            </div>

            <div className="flex gap-2">
                <button type="submit" className="border px-4 py-2 hover:bg-gray-100">
                    {selectedUser ? "Update user" : "Create User"}
                </button>
                {selectedUser && (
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