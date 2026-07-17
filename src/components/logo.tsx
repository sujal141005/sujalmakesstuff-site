import Image from "next/image";

export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo.svg"
      alt="SujalMakesStuff"
      width={1024}
      height={400}
      className={className}
      priority={priority}
    />
  );
}
