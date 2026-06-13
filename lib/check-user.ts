import "server-only";
import { Plan } from "@/types/plans";
import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma";
import { PLANS } from "./constants";

export const getCurrentPlan = async (): Promise<Plan> => {
  const { has } = await auth();

  if (has({ plan: "creator" })) return "creator";
  if (has({ plan: "architect" })) return "architect";

  return "starter";
};

export const checkUser = async () => {
  const user = await currentUser();

  if (!user) return null;

  try {
    const currentPlan = await getCurrentPlan();

    const existing = await db.user.findUnique({
      where: {
        clerkId: user.id,
      },
    });

    if (existing) {
      if (existing.plan !== currentPlan)
        return await db.user.update({
          where: {
            clerkId: user.id,
          },
          data: {
            plan: currentPlan,
            credits: existing.credits + PLANS[currentPlan].credits,
          },
        });

      return existing;
    }

    return await db.user.create({
      data: {
        clerkId: user.id,
        email: user.emailAddresses[0].emailAddress,
        name: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
        plan: "starter",
        credits: PLANS.starter.credits,
        imageUrl: user.imageUrl ?? "",
      },
    });
  } catch (error) {
    console.error("Error checking/creating user:", error);
    return null;
  }
};
