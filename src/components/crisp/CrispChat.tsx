"use client";

import { useEffect } from "react";
import { Crisp } from "crisp-sdk-web";
const CrispChat = () => {
  useEffect(() => {
    Crisp.configure("81321c8a-6df0-4101-8860-0d127514a0fe");
  }, []);
  return null;
};

export default CrispChat;
