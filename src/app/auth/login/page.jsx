import { Suspense } from "react";
import LoginClient from "./LoginComponent";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading login...</div>}>
      <LoginClient />
    </Suspense>
  );
}
