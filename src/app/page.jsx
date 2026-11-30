import Image from "next/image";
import { Header } from "./components/header";
import { Container } from "./components/container";
import { Container2 } from "./components/container2";
import { Container3 } from "./components/container3";
import { Container4 } from "./components/container4";
import { Container5 } from "./components/container5";
import { Container6 } from "./components/container6";
import { Container7 } from "./components/container7";

export default function Home() {
  return (
    <div className="min-w-screen min-h-screen bg-black font-['Manrope'] ">
      <Header />
      <Container />
      <Container2 />
      <Container3 />
      <Container4 />
      <Container5 />
      <Container6 />
      <Container7 />
    </div>
  );
}
