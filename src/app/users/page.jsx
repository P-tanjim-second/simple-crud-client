import React from 'react';
import { getUsers } from '../lib/data';
import UsersTable from '../components/UsersTable';

const Users = async () => {
    const users = await getUsers();
    return (
        <div>
            This is users page 
            <p>user total : {users.length}</p>
            <UsersTable users={users}></UsersTable>
        </div>
    );
};

export default Users;