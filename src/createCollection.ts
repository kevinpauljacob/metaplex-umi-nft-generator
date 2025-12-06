import * as dotenv from "dotenv";
dotenv.config();

import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { setupUmi } from "./utils/config";
import { uploadImage, uploadMetadata } from "./utils/upload";
import { createNftCollection } from "./utils/collection";
import { sol } from "@metaplex-foundation/umi";

const run = async () => {
  const argv = await yargs(hideBin(process.argv))
    .option("imagePath", { type: "string", demandOption: true })
    .option("name", { type: "string", default: "My Collection" })
    .option("description", {
      type: "string",
      default: "This is a Collection on Solana",
    })
    .option("externalUrl", {
      type: "string",
      default: "https://example.com",
    }).argv;

  const keypairSecret = process.env.KEYPAIR;
  if (!keypairSecret) throw new Error("KEYPAIR env var required");

  const rpcUrl = process.env.RPC;
  if (!rpcUrl) throw new Error("RPC env var required");

  const { umi } = setupUmi(rpcUrl, keypairSecret);

  console.log("Airdropping 1 SOL...");
  await umi.rpc.airdrop(umi.identity.publicKey, sol(1));

  const imageUri = await uploadImage(umi, argv.imagePath);
  console.log("Image URI:", imageUri);

  const metadata = {
    name: argv.name,
    description: argv.description,
    image: imageUri,
    external_url: argv.externalUrl,
    properties: {
      files: [{ uri: imageUri, type: "image/jpeg" }],
      category: "image",
    },
  };

  const metadataUri = await uploadMetadata(umi, metadata);
  console.log("Metadata URI:", metadataUri);

  const { signature, collectionPublicKey } = await createNftCollection(
    umi,
    argv.name,
    metadataUri
  );
  console.log("Collection Created");
  console.log(
    `Explorer: https://explorer.solana.com/tx/${signature}?cluster=devnet`
  );
  console.log(
    `Metaplex: https://core.metaplex.com/explorer/collection/${collectionPublicKey}?env=devnet`
  );
};

run().catch(console.error);
