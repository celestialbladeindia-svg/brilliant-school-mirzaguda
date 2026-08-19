import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySession } from "../../lib/auth";
import AdminAssist from "../../components/AdminAssist";
import type { ReactNode } from "react";

export default async function AdministrativeHallLayout({ children }: { children: ReactNode }) {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  return <>{children}{session && <AdminAssist role={session.role} />}</>;
}
