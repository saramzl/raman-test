import Image from "next/image";
import Invoices from "./invoices/page";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="my-3 w-full max-w-6xl">
        <Invoices />
      </div>
    </div>
  );
}
