import { useRef } from "react";

import { CreateUserBox } from "../components/CreateUserBox";
import { LoginBox } from "../components/LoginBox";
import { ArrowLeft } from "../assets/ArrowLeft";
import { ArrowRight } from "../assets/ArrowRight";
import { EFBoxfile } from "../objects/EFBoxFile";

import "../styles/home.css";

export function Home() {
  console.log(new EFBoxfile("ilhbiolhbl.bl", "jlknlkjn", "lkjnpöoiljnoöin"));
  const containerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const container = containerRef.current;
    if (!container) return;

    const scrollAmount: number = container.offsetWidth;
    container.scrollLeft += direction === "left" ? -scrollAmount : scrollAmount;
  };

  return (
    <main>
      <section className="login-container" ref={containerRef}>
        <CreateUserBox />
        <LoginBox />
      </section>
      <div>
        <button
          className="transparent"
          onClick={() => {
            scroll("left");
          }}
        >
          <ArrowLeft />
        </button>
        <button
          className="transparent"
          onClick={() => {
            scroll("right");
          }}
        >
          <ArrowRight />
        </button>
      </div>
    </main>
  );
}
