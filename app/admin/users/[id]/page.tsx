import * as React from "react";
import { UserDetailAdminClient } from "./UserDetailAdminClient";

export default async function AdminUserDetailPage(
  props: {
    params: Promise<{ id: string }>;
  }
) {
  const params = await props.params;
  return <UserDetailAdminClient id={params.id} />;
}
