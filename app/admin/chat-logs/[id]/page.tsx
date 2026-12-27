import * as React from "react";
import { ChatSessionDetailClient } from "./ChatSessionDetailClient";

export default async function AdminChatSessionDetailPage(
  props: {
    params: Promise<{ id: string }>;
  }
) {
  const params = await props.params;
  return <ChatSessionDetailClient id={params.id} />;
}
