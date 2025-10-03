import { Avatar, AvatarImage } from "../ui/avatar";

import { AvatarFallback } from "@radix-ui/react-avatar";

const UserAvatar = (props: {
  name: string | null;
  id: string;
  email: string;
  emailVerified: Date | null;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
}) => {
  return (
    <Avatar className="h-8 w-8">
      <AvatarImage src={props.image ?? undefined} />
      <AvatarFallback>{props.name?.charAt(0)}</AvatarFallback>
    </Avatar>
  );
};

export default UserAvatar;
