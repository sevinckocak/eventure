import React from "react";
import { useRegisterPushToken } from "../hooks/useRegisterPushToken";
import { useFcmTopic } from "../hooks/useFcmTopic";

export default function PushBootstrap() {
  useRegisterPushToken();
  useFcmTopic();
  return null;
}
