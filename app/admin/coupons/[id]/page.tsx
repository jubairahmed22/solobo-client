import * as React from "react";
import { CouponFormClient } from "../CouponFormClient";

export default async function EditCouponPage(
  props: {
    params: Promise<{ id: string }>;
  }
) {
  const params = await props.params;
  return <CouponFormClient mode="edit" id={params.id} />;
}
