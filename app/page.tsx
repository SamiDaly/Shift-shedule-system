import Image from "next/image";
import PublicHeader from "./components/publicView/Hero";
import Features from "./components/publicView/Features";

export default function Home() {
  return (
    <>
      <PublicHeader />
      <Features />
    </>
  );
}
