import { createGenericFile } from "@metaplex-foundation/umi";
import fs from "fs";
import path from "path";

export const uploadImage = async (
  umi: any,
  imagePath: string
): Promise<string> => {
  if (!fs.existsSync(imagePath))
    throw new Error(`Image file not found: ${imagePath}`);
  const imageFile = fs.readFileSync(path.resolve(imagePath));
  const filename = path.basename(imagePath);
  const umiImageFile = createGenericFile(imageFile, filename, {
    tags: [{ name: "Content-Type", value: "image/jpeg" }],
  });
  const [imageUri] = await umi.uploader.upload([umiImageFile]);
  return imageUri;
};

export const uploadMetadata = async (
  umi: any,
  metadata: any
): Promise<string> => {
  return await umi.uploader.uploadJson(metadata);
};
