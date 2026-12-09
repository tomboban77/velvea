/**
 * Puts one basket at the front of the corporate list (9 Dec 2026: the owner
 * wants The Grand Indulgence Gourmet Gift Box to lead it).
 *
 *   npx tsx --env-file=.env scripts/corporate-order.ts            # report only
 *   npx tsx --env-file=.env scripts/corporate-order.ts --apply    # write
 *
 * Runs against PRODUCTION (.env). It rewrites `position` on the join rows of
 * the THEME collection "corporate" and nothing else.
 *
 * That list feeds the homepage corporate rail and /corporate, where the first
 * basket is also the photo standing in front in the hero. The importer gives a
 * new product whatever position its collection happened to have in the file,
 * so a new box never lands first on its own.
 *
 * The rest keep the order shoppers see today: read with the same tie-breakers
 * as collectionProductOrder in src/lib/queries.ts, then numbered 1, 2, 3...
 * Idempotent.
 */
import { PrismaClient } from "@prisma/client";

const APPLY = process.argv.includes("--apply");
const LEAD = "the-grand-indulgence-gourmet-gift-box";
const prisma = new PrismaClient();

async function main() {
  const rows = await prisma.productCollection.findMany({
    where: { collection: { type: "THEME", slug: "corporate" } },
    orderBy: [{ position: "asc" }, { product: { featured: "desc" } }, { product: { createdAt: "desc" } }, { product: { id: "asc" } }],
    include: { product: { select: { slug: true } } },
  });
  const lead = rows.find((r) => r.product.slug === LEAD);
  if (!lead) {
    console.log(`Stopped, nothing written: ${LEAD} is not in the corporate collection.`);
    process.exitCode = 1;
    return;
  }
  const ordered = [lead, ...rows.filter((r) => r !== lead)];
  const moves = ordered.map((r, position) => ({ r, position })).filter(({ r, position }) => r.position !== position);

  for (const [position, r] of ordered.entries()) {
    console.log(`  ${position}  ${r.product.slug}${r.position === position ? "" : `  (was ${r.position})`}`);
  }
  console.log(`\n${moves.length} row(s) to move.`);
  if (!APPLY) {
    if (moves.length) console.log("Report only. Re-run with --apply to write.");
    return;
  }
  await prisma.$transaction(
    moves.map(({ r, position }) =>
      prisma.productCollection.update({
        where: { productId_collectionId: { productId: r.productId, collectionId: r.collectionId } },
        data: { position },
      }),
    ),
  );
  console.log("Written.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
