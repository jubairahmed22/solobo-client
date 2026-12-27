import * as React from "react";
import { CategoryFormClient } from "../CategoryFormClient";

export default async function EditCategoryPage(
  props: {
    params: Promise<{ id: string }>;
  }
) {
  const params = await props.params;
  return <CategoryFormClient mode="edit" id={params.id} />;
}
