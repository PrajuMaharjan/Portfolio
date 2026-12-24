import Image from "next/image";

export default function Home() {
  const name = "Praju";
  return (
    <>
      <h1>Hello {name}</h1>
      <Image src="../public/foto.jpg" alt="My Image" width={200} height={200} />
    </>
  );
}