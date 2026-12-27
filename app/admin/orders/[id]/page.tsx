import * as React from "react";
import { OrderDetailAdminClient } from "./OrderDetailAdminClient";

export default async function AdminOrderDetailPage(
  props: {
    params: Promise<{ id: string }>;
  }
) {
  const params = await props.params;
  return <OrderDetailAdminClient id={params.id} />;
}
