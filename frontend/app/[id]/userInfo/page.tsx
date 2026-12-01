import { Suspense } from "react";
import NavbarUi from "@/components/Navbar";
import UserInformation from "@/components/UserInfo";

export default function UserInfo() {
  return (
    <div>
      <Suspense fallback={<p className="text-center">Loading page...</p>}>
        <NavbarUi />
        <UserInformation />
      </Suspense>
    </div>
  );
}
