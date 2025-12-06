Here’s a cleaned up, well-structured, and more professional version of your README with consistent formatting, clearer instructions, and proper Markdown style:

---

# Metaplex UMI NFT Generator

This project allows you to create an NFT collection and mint NFTs into that collection on the Solana blockchain using the **Metaplex UMI** framework.

---

## Prerequisites

Before you begin, make sure you have the following installed and configured:

### 1. Install Bun

Install Bun from [https://bun.sh](https://bun.sh) and verify installation:

```bash
bun --version
```

### 2. Install Dependencies

Install all project dependencies:

```bash
bun install
```

### 3. Set Up Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Then edit `.env` and set the following values:

```env
KEYPAIR=<your-base58-private-key>
RPC=https://api.devnet.solana.com
```

⚠️ **Important:** Never commit your private key to version control.

---

## Usage

### 4. Create an NFT Collection

Run the following command to create a collection:

```bash
bun run createCollection \
  --imagePath <path-to-collection-image> \
  --name <collection-name> \
  --description <collection-description> \
  --externalUrl <external-url>
```

#### Example

```bash
bun run createCollection \
  --imagePath assets/collection-image.jpg \
  --name "My Collection" \
  --description "This is my NFT collection" \
  --externalUrl "https://example.com"
```

#### Output

The script will print:

- The `collectionPublicKey`
- Transaction signature

Save the `collectionPublicKey` to use when minting NFTs into this collection.

---

### 5. Add an NFT to a Collection

Mint an NFT into an existing collection using:

```bash
bun run createNFT \
  --imagePath <path-to-nft-image> \
  --name <nft-name> \
  --description <nft-description> \
  --externalUrl <external-url> \
  --collectionPublicKey <collection-public-key>
```

#### Example

```bash
bun run createNFT \
  --imagePath assets/nft-image.png \
  --name "My NFT" \
  --description "This is my first NFT" \
  --externalUrl "https://example.com" \
  --collectionPublicKey <your-collection-public-key>
```

#### Output

The script will:

- Upload metadata and image
- Mint the NFT
- Attach it to the specified collection
- Print the transaction signature

---

## Project Structure

```
src/
  ├── createCollection.ts   # Collection minting script
  ├── createNFT.ts          # NFT minting script
  └── utils/                # UMI setup, uploads, and helpers
```

---

## Notes

- Always test on **Solana Devnet** before deploying to Mainnet.
- Make sure your wallet has sufficient SOL for transaction fees.
- If you experience RPC rate limits, try a different RPC provider.

---

## License

This project is licensed under the **ISC License**.

---

If you’d like, I can also help you add:
✅ CLI argument validation
✅ Better logging
✅ Mainnet support
✅ Batch NFT minting
✅ Example `.env.example` file
