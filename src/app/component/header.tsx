import Image from "next/image";

export default function Header() {
  return (
    <div className="w-full h-full flex justify-center items-center flex-col">
      <Image
        src="/header.svg"
        width={100}
        height={100}
        alt="Header image"
        className="w-full h-full object-cover "
      />

      <div className="w-5/6 my-10">
        <Image
          src="/header2.svg"
          width={130}
          height={100}
          alt="Header image"
          className="w-full h-full rounded-2xl  "
        />
      </div>
    </div>
  );
}
