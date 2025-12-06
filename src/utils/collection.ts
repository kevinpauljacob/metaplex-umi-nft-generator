import { createCollection, create } from "@metaplex-foundation/mpl-core";
import { generateSigner } from "@metaplex-foundation/umi";
import { base58 } from "@metaplex-foundation/umi/serializers";
import { PublicKey } from "@metaplex-foundation/umi";

export interface CollectionResult {
  signature: string;
  collectionPublicKey: PublicKey;
}

export const createNftCollection = async (
  umi: any,
  name: string,
  uri: string
): Promise<CollectionResult> => {
  const collection = generateSigner(umi);
  const tx = await createCollection(umi, {
    collection,
    name,
    uri,
  }).sendAndConfirm(umi);
  const signature = base58.deserialize(tx.signature)[0];
  return { signature, collectionPublicKey: collection.publicKey };
};

export const createNftInCollection = async (
  umi: any,
  collectionPublicKey: PublicKey,
  name: string,
  uri: string
): Promise<string> => {
  const asset = generateSigner(umi);
  const tx = await create(umi, {
    asset,
    collection: { publicKey: collectionPublicKey },
    name,
    uri,
  }).sendAndConfirm(umi);
  const signature = base58.deserialize(tx.signature)[0];
  return signature;
};
