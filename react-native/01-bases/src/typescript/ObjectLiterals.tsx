interface Person {
  age: number;
  firstName: string;
  lastName: string;
  address: Address;
}

interface Address {
  country: string;
  houseNo: string;
  street?: string;
}

export const ObjectLiterals = () => {
  const person: Person = {
    age: 38,
    firstName: "Manuel",
    lastName: "Flores",
    address: {
      country: "Canada",
      houseNo: "615",
    },
  };

  return (
    <>
      <h3>Objeto literales</h3>
      <pre>{JSON.stringify(person, null, 2)}</pre>
    </>
  );
};
