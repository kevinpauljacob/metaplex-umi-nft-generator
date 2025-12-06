import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { mplCore } from "@metaplex-foundation/mpl-core";
import { irysUploader } from "@metaplex-foundation/umi-uploader-irys";
import { keypairIdentity } from "@metaplex-foundation/umi";
import { base58 } from "@metaplex-foundation/umi/serializers";

export interface Config {
  umi: any;
  signer: any;
}

export const setupUmi = (rpcUrl: string, keypairSecret: string): Config => {
  const umi = createUmi(rpcUrl)
    .use(mplCore())
    .use(irysUploader({ address: "https://devnet.irys.xyz" }));

  const keypairBytes = base58.serialize(keypairSecret);
  const keypair = umi.eddsa.createKeypairFromSecretKey(keypairBytes);
  umi.use(keypairIdentity(keypair));

  return { umi, signer: keypair };
};
