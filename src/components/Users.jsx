import React, { use, useState } from 'react';

const Users = ({ usersPromise }) => {
    const initialUsers = use(usersPromise)
    const [users, setUsers] = useState(initialUsers);



    const handleUser = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name, email);

        const newUser = { name, email };

        // send data to the server

        fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })
            .then(res => res.json())
            .then(data => {
                console.log('after post', data)
                const newUsers = [...users, data]
                setUsers(newUsers);
                e.target.reset();
            })

    }
    return (
        <div>
            <form onSubmit={handleUser}>
                <input name='name' type="text" />
                <br />
                <input type="email" name="email" id="" />
                <br />
                <button>Add User</button>
            </form>
            <h2>Users:</h2>
            <div>
                {users.map(user => <p key={user.id}>  {user.name} Email:{user.email} </p>)}
            </div>
        </div>
    );
};

export default Users;