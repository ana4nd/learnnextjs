import { Suspense, use } from "react";


interface User {
    id: number;
    firstName: string;
    lastName : string;
}

interface UsersResponse{
    users: User[];
}

function getUsers(): Promise<UsersResponse>{
    return fetch("https://dummyjson.com/users").then(res=> res.json());
}

export default function UseHookExample() {

    const usersPromise = getUsers();

  return (
    <div>
        <h1>Use hook Example</h1>
        <Suspense
        fallback={
            <div>Loading...</div>
        } >
          <UserList usersPromise = {usersPromise}/>  

        </Suspense>
    </div>
  )
}

function UserList({usersPromise}:{usersPromise : Promise<UsersResponse>}){

    const getUsersList = use(usersPromise)

    return (
        <div>
            {
                getUsersList.users.map(user=>(
                    <div key={user.id}>
                        <p>
                            {user.firstName}-{user.lastName}
                        </p>
                    </div>
                ))
            }
        </div>
    )

}