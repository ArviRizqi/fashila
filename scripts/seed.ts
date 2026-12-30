import { getCliClient } from "sanity/cli";
import { initialBoutique } from "../src/constants/boutique";
async function seed() {
  const client = getCliClient({ apiVersion: "2025-08-12" });
  if (await client.fetch('count(*[_id in ["boutique","drafts.boutique"]])')) {
    console.log("Existing boutique left unchanged.");
    return;
  }
  await client.createIfNotExists({
    _id: "boutique",
    _type: "boutique",
    ...initialBoutique,
  });
  console.log("Boutique published.");
}
seed().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
