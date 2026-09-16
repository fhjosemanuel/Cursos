import { useUsers } from "../hooks/useUsers";
import { UserRow } from "./UserRow";

export const UsersPage = () => {
  const { users, nextPage, prevPage } = useUsers();

  console.log(users);

  return (
    <>
      <h3>Usuarios:</h3>

      <table className="w-125 bg-white rounded-xl">
        <thead>
          <tr>
            <th>Avatar</th>
            <th>Nombre</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </tbody>
      </table>

      <div className="flex justify-between w-125 mt-2">
        <button
          className="p-2 bg-blue-500 text-white rounded-xl"
          onClick={prevPage}
        >
          Prev
        </button>
        <button
          className="p-2 bg-blue-500 text-white rounded-xl"
          onClick={nextPage}
        >
          Next
        </button>
      </div>
    </>
  );
};
