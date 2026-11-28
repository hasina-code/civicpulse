import Image from "next/image";

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading CivicPulse"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07111f] px-5"
      role="status"
    >
      <div
        aria-hidden="true"
        className="absolute h-64 w-64 rounded-full bg-cyan-400/10 blur-[100px]"
      />
      <div className="relative flex flex-col items-center gap-6">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-full border-[3px] border-cyan-100/15 border-r-cyan-300 border-t-cyan-300"
          />
          <Image
            alt=""
            aria-hidden="true"
            className="h-12 w-12 object-contain"
            height={48}
            priority
            src="/images/Logo.png"
            width={48}
          />
        </div>
        <p className="text-xl font-black tracking-tight text-white">
          Civic<span className="text-cyan-300">Pulse</span>
        </p>
      </div>
    </main>
  );
}
