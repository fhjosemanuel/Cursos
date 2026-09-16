import { useAuthContext } from "../hooks/useAuthContext";

export const LoginPage = () => {
  const { isChecking, isAuthenticated, loginWithEmailPassword, user, logout } =
    useAuthContext();

  if (isChecking) {
    return <h1>Verificando usuario</h1>;
  }

  return (
    <>
      {isAuthenticated ? (
        <>
          <h3>Bienvenido</h3>

          <pre>{JSON.stringify(user, null, 2)}</pre>

          <button
            className="bg-blue-500 p-2 text-white rounded-xl mt-2"
            onClick={() => logout()}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <h3>Ingresar a la aplicación</h3>

          <button
            className="bg-blue-500 p-2 text-white rounded-xl mt-2"
            onClick={() => loginWithEmailPassword("fhjosemanuel@gmail.com", "")}
          >
            Ingresar
          </button>
        </>
      )}
    </>
  );
};
