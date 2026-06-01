import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {

    const [users, setUsers] = useState([]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
const [phone, setPhone] = useState("");
    const [editId, setEditId] = useState(null);

    // GET USERS
    const getUsers = () => {
        axios.get("http://localhost:8000/class")
            .then((res) => setUsers(res.data))
            .catch((err) => console.error(err));
    };

    useEffect(() => {
        getUsers();
    }, []);

    // SELECT USER TO EDIT
    const handleEdit = (user) => {
        setEditId(user.id);

        setName(user.name);
        setEmail(user.email);
        setPassword(user.password);
        setPhone(user.phone);
    };

    // UPDATE USER
    const handleUpdate = () => {

        axios.put(`http://localhost:8000/edit/${editId}`, {
            name,
            email,
            password,
            phone
        })

        .then(() => {
            alert("User Updated");

            getUsers();

            setName("");
            setEmail("");
            setPassword("");
            setPhone("");
            setEditId(null);
        })

        .catch((err) => {
            console.error(err);
            alert("Update Failed");
        });
    };

    // DELETE USER
    const handleDelete = (id) => {

        axios.delete(`http://localhost:8000/remove/${id}`)

        .then(() => {
            alert("User Deleted");
            getUsers();
        })

        .catch((err) => {
            console.error(err);
        });
    };

    return (
        <div className="p-5">

          

            {/* TABLE */}

            <table border="3" className="bg-yellow-50 w-full text-center">

                <thead className="bg-blue-500 text-white">
                    <tr>
                        <th className="p-4">Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Password</th>
                        <th className="p-4">phone</th>
                        <th className="p-4">Action</th>
                    </tr>
                </thead>

                <tbody>

                    {users.map((user) => (

                        <tr key={user.id}>

                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.password}</td>
                            <td>{user.Phone}</td>

                            <td className="space-x-2 p-2">

                                <button
                                    onClick={() => handleEdit(user)}
                                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(user.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                    >
                                    Delete
                                </button>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>
              {/* UPDATE FORM */}

            <div className="space-y-3 mb-5">

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 w-full"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2 w-full"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-2 w-full"
                />
                <input
                    type="number"
                    placeholder="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="border p-2 w-full"
                />
                <button
                    onClick={handleUpdate}
                    className="bg-green-600 text-white px-5 py-2 rounded"
                >
                    Update User
                </button>

                <Link to="/form">Get started</Link>

            </div>

        </div>
    );
}