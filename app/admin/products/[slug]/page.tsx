import * as React from "react";
import { ProductEditAdminClient } from "./ProductEditAdminClient";

export default async function AdminProductEditPage(
  props: {
    params: Promise<{ slug: string }>;
  }
) {
  const params = await props.params;
  return <ProductEditAdminClient slug={params.slug} />;
}
