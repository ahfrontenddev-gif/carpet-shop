import "server-only";

import { createNextServerHelpers } from "@appwrite.io/react/server/next";
import { redirect } from "next/navigation";

export async function getAuthenticatedUser() {
  const helpers = createNextServerHelpers({
    endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!,
    projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!,
  });

  const user = await helpers.getLoggedInUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}
