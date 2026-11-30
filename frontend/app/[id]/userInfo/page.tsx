import { Suspense } from "react";
import UserInformation from "@/components/UserInfo";

export default function UserInfo() {
  return (
    <div>
      <Suspense fallback={<p className="text-center">Loading page...</p>}>
        <UserInformation />
      </Suspense>
    </div>
  );
}
