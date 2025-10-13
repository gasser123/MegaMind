import { prisma } from "@/prisma";

const DAY_IN_MS = 1 * 24 * 60 * 60 * 1000;

export const checkSubscription = async (userId: string) => {
  const userSubscription = await prisma.userSubscription.findUnique({
    where: {
      userId,
    },
  });

  if (!userSubscription) {
    return false;
  }

  const isValid =
    userSubscription.stripePriceId &&
    userSubscription.stripeCurrentPeriodEnd &&
    userSubscription.stripeCurrentPeriodEnd.getTime() + DAY_IN_MS > Date.now();

  return !!isValid;
};
