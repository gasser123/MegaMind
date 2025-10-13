import Heading from "@/components/Heading";
import { checkSubscription } from "@/lib/subscription/subscription";
import { Settings as SettingsIcon } from "lucide-react";
import SubscriptionButton from "./SubscriptionButton";
const Settings = async (props: {
  name: string | null;
  id: string;
  email: string;
  emailVerified: Date | null;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
}) => {
  const isPro = await checkSubscription(props.id);

  return (
    <div>
      <Heading
        title="Settings"
        description="Manage account settings"
        icon={SettingsIcon}
        iconColor="text-gray-700"
        bgColor="bg-gray-700/10"
      />
      <div className="px-4 lg:px-8 space-y-4 ">
        <div className="text-muted-foreground text-sm">
          {isPro
            ? "You are currently on a Pro plan."
            : "You are currently on a free plan."}
        </div>
        <SubscriptionButton isPro={isPro} />
      </div>
    </div>
  );
};

export default Settings;
