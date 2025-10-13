"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import axios from "axios";
import { Zap } from "lucide-react";
import { useState } from "react";

interface Props {
  isPro: boolean;
}
const SubscriptionButton = ({ isPro = false }: Props) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const onClickHandler = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get("/api/stripe");
      window.location.href = response.data.url;
    } catch (error) {
      console.log("BILLING_ERROR", error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Button
      variant={isPro ? "default" : "premium"}
      onClick={onClickHandler}
      disabled={isLoading}
    >
      {isLoading ? <Spinner /> : isPro ? "Manage Subscription" : "Upgrade"}
      {isLoading ? null : !isPro && <Zap className="w-4 h-4 ml-2 fill-white" />}
    </Button>
  );
};

export default SubscriptionButton;
