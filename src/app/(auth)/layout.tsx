import { buttonVariants } from "@/src/shared/ui/button";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import Logo from "@/public/logo.png";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center">
      <Link
        href={"/"}
        className={buttonVariants({
          variant: "outline",
          className: "absolute top-4 left-4",
        })}
      >
        <ArrowLeft size={4} />
        Назад
      </Link>
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link
          href={"/"}
          className="flex items-center gap-2 self-center font-medium"
        >
          <Image src={Logo} alt="Logo" width={32} height={32} />
          XXCAESAR.
        </Link>
        {children}

        <div className="text-balance text-center text-xs text-muted-foreground">
          Нажимая «Продолжить», вы соглашаетесь с нашими{" "}
          <span className="hover:text-primary hover:underline">
            Правилами использования
          </span>{" "}
          и{" "}
          <span className="hover:text-primary hover:underline">
            Политикой конфиденциальности
          </span>
          .
        </div>
      </div>
    </div>
  );
}
