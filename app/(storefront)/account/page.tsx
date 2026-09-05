import Link from "next/link";
import { UserCircle2, PackageSearch, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AccountPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-20 text-center">
      <UserCircle2 className="size-16 text-brand-600" />
      <h1 className="text-2xl font-bold">Your Account</h1>
      <p className="text-sm text-[var(--text-tertiary)]">
        Guest checkout is enabled — no account is required to shop. Track any order using its order number.
      </p>
      <Link href="/track-order" className="w-full">
        <Button className="w-full gap-2"><PackageSearch className="size-4" /> Track an Order</Button>
      </Link>
      <Link href="/admin/login" className="w-full">
        <Button variant="outline" className="w-full gap-2"><ShieldCheck className="size-4" /> Admin Sign In</Button>
      </Link>
    </div>
  );
}
