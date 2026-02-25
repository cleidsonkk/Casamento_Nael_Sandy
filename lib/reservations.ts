import { prisma } from "@/lib/prisma";

export async function releaseExpiredReservations() {
  const now = new Date();

  await prisma.gift.updateMany({
    where: {
      reserveExpiresAt: { not: null, lte: now }
    },
    data: {
      reservedByName: null,
      reservedByPhone: null,
      reservedAt: null,
      reserveExpiresAt: null
    }
  });
}
