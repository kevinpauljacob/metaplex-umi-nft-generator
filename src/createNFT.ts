import * as dotenv from "dotenv";
dotenv.config();

import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { setupUmi } from "./utils/config";
import { uploadImage, uploadMetadata } from "./utils/upload";
import { createNftInCollection } from "./utils/collection"; // New function
import { sol } from "@metaplex-foundation/umi";
import { publicKey } from "@metaplex-foundation/umi"; // For parsing collection key

const run = async () => {
  const argv = await yargs(hideBin(process.argv))
    .option("imagePath", { type: "string", demandOption: true })
    .option("name", { type: "string", default: "My NFT" })
    .option("description", {
      type: "string",
      default: "This is an NFT on Solana",
    })
    .option("externalUrl", {
      type: "string",
      default: "https://example.com",
    })
    .option("collectionPublicKey", { type: "string", demandOption: true }).argv; // Required

  const keypairSecret = process.env.KEYPAIR;
  if (!keypairSecret) throw new Error("KEYPAIR env var required");

  const rpcUrl = process.env.RPC;
  if (!rpcUrl) throw new Error("RPC env var required");

  const { umi } = setupUmi(rpcUrl, keypairSecret);

  //   console.log("Airdropping 1 SOL...");
  //   await umi.rpc.airdrop(umi.identity.publicKey, sol(1));

  const imageUri = await uploadImage(umi, argv.imagePath);
  console.log("Image URI:", imageUri);

  const metadata = {
    name: argv.name,
    description: argv.description,
    image: imageUri,
    external_url: argv.externalUrl,
    attributes: [
      { trait_type: "trait1", value: "value1" },
      { trait_type: "trait2", value: "value2" },
    ],
    properties: {
      files: [{ uri: imageUri, type: "image/png" }], // Adjusted for PNG
      category: "image",
    },
  };

  const metadataUri = await uploadMetadata(umi, metadata);
  console.log("Metadata URI:", metadataUri);

  const collectionPublicKey = publicKey(argv.collectionPublicKey);
  const signature = await createNftInCollection(
    umi,
    collectionPublicKey,
    argv.name,
    metadataUri
  );
  console.log("NFT Added to Collection");
  console.log(
    `Explorer: https://explorer.solana.com/tx/${signature}?cluster=devnet`
  );
  console.log(
    `Metaplex: https://core.metaplex.com/explorer/${collectionPublicKey}?env=devnet`
  );
};

run().catch(console.error);
