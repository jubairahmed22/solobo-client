import * as React from "react";
import { BrandFormClient } from "../BrandFormClient";

export default async function EditBrandPage(
  props: {
    params: Promise<{ id: string }>;
  }
) {
  const params = await props.params;
  return <BrandFormClient mode="edit" id={params.id} />;
}
