import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySession } from "../../lib/auth";
import AdminAssist from "../../components/AdminAssist";
import DynamicAdminHelper from "../../components/DynamicAdminHelper";
import type { ReactNode } from "react";

export default async function AdministrativeHallLayout({ children }: { children: ReactNode }) {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  return <>{children}{session && <><DynamicAdminHelper /><AdminAssist role={session.role} /></>}</>;
}
