import Link from "next/link";
import Image from "next/image";
import GlareHover from "../react-bits/GlareHover";

export default function Logo() {
  return (
    <GlareHover
      glareOpacity={0.3}
      glareAngle={-30}
      glareSize={300}
      transitionDuration={800}
      playOnce={false}
    >
      <Link
        href={""}
        className="flex items-center space-x-3 rtl:space-x-reverse "
      >
        <Image src={"/1.png"} alt="" width={90} height={10} />
      </Link>
    </GlareHover>
  );
}
