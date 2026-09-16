export const BasicTypes = () => {
  const name: string = "Fernando";
  const age: number = 38;
  const isActive: boolean = false;

  const powers: string[] = ["React", "ReactNative", "Astro"];

  return (
    <>
      <h3>Tipo básicos</h3>
      {name} - {age} - {isActive ? "Activo" : "No activo"}
      <p>{powers.join(", ")}</p>
    </>
  );
};
