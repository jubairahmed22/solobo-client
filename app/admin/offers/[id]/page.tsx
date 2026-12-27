import * as React from "react";
import { OfferFormClient } from "../OfferFormClient";

export default async function EditOfferPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  return <OfferFormClient mode="edit" id={params.id} />;
}
