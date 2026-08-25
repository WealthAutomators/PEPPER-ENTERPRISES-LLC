/**
 * Downloads unique Unsplash images for PEPPER ENTERPRISES LLC marketplace.
 * Uses direct images.unsplash.com URLs (no API key required / committed).
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const POOLS = {
  hero: [
    "photo-1618221195710-e982f1f8752b",
    "photo-1600210492486-724fe5c67fb0",
    "photo-1600607687644-c7171b42498b",
  ],
  electronics: [
    "photo-1478720568477-152d9b164e26",
    "photo-1625948515291-69613efd103f",
    "photo-1558618666-fcd25c85cd64",
    "photo-1516035069371-29a1b244cc32",
    "photo-1593642532823-8fa782be72a5",
    "photo-1498049794561-7780e7231661",
  ],
  homeKitchen: [
    "photo-1556911221-bff31c812bea",
    "photo-1556909114-f6e7ad7d5046",
    "photo-1556910103-1c02745aae4d",
    "photo-1585515320310-259814833e95",
    "photo-1585515680365-986b5a5d267a",
    "photo-1615876230152-9b0b0b0b0b0b",
    "photo-1583847260160-a63b3f677b9a",
    "photo-1616486338812-3dadae4b4ace",
    "photo-1631889992164-882aae16d807",
  ],
  bathroom: [
    "photo-1584622650111-993a426fbf0a",
    "photo-1620626011764-996317b8d101",
    "photo-1600566753190-17fedebaa088",
    "photo-1507652313519-d4e9174996ca",
  ],
  toys: [
    "photo-1587654780291-39c9404d746b",
    "photo-1566576912321-d58ddd7a6088",
    "photo-1515488042361-ee00e5178171",
    "photo-1558068710-1c8e0857584f",
    "photo-1606092195730-5d7b9af1efc5",
  ],
  pets: [
    "photo-1583511655852-d21ac8a622af",
    "photo-1548199973-03cce0cfb87f",
    "photo-1450778869180-41d0601e046e",
    "photo-1587300003388-59208bab869e",
  ],
  beauty: [
    "photo-1596755389378-c31d21fd1273",
    "photo-1570172619644-df0cb7bf0a08",
    "photo-1612817288484-6f916006177a",
    "photo-1522335780783-8b0812a2bb33",
  ],
  sports: [
    "photo-1592432670736-3299669ea351",
    "photo-1530549387789-4c1017266635",
    "photo-1504280390367-361c6d9f38f4",
    "photo-1478131143081-80f7f84ca84d",
    "photo-1517836357463-d25dfeac3438",
  ],
  office: [
    "photo-1497366216548-37526070297c",
    "photo-1486312338219-ce68d2c6f44d",
    "photo-1593062096039-9a26b09da705",
    "photo-1518455027359-f3f8164ba9bd",
  ],
  fashion: [
    "photo-1590874103328-eac38a683ce7",
    "photo-1548036328-c9fa89d128fa",
    "photo-1553062407-98eeb64c6a62",
  ],
  baby: [
    "photo-1515488042361-ee00e5178171",
    "photo-1555252337-59f4fe5e5c77",
    "photo-1519689680058-324335c77eba",
  ],
  health: [
    "photo-1544367567-0f2fcb009e0b",
    "photo-1506126613408-eca07ce68773",
    "photo-1512621776951-a57141f2eefd",
    "photo-1571019614242-c5c5dee9f50b",
  ],
  travel: [
    "photo-1469854523086-cc02fe5d8800",
    "photo-1488646953014-85cb44e25828",
    "photo-1501785888041-af3ef285b470",
    "photo-1436491865332-7a61a109cc05",
  ],
  storage: [
    "photo-1558618666-fcd25c85cd64",
    "photo-1595428774223-ef52624120d2",
    "photo-1513693412062-9e5b5b8b8b8b",
    "photo-1507473885765-e6ed057f782c",
  ],
  lifestyle: [
    "photo-1600210492486-724fe5c67fb0",
    "photo-1600607687644-c7171b42498b",
    "photo-1600566753086-00f18fb6b3ea",
    "photo-1600585154340-be6161a56a0c",
    "photo-1493663284031-b7e3aefcae8e",
    "photo-1618221195710-e982f1f8752b",
    "photo-1616486338812-3dadae4b4ace",
    "photo-1586023496775-813d975d5192",
    "photo-1555041169-4ebf927d8357",
    "photo-1524758631624-e2822e304c36",
  ],
};

const CATEGORY_SLUG_POOL = {
  electronics: POOLS.electronics,
  "home-kitchen": POOLS.homeKitchen,
  bathroom: POOLS.bathroom,
  "educational-toys": POOLS.toys,
  "pet-supplies": POOLS.pets,
  beauty: POOLS.beauty,
  "sports-outdoors": POOLS.sports,
  "office-supplies": POOLS.office,
  "fashion-accessories": POOLS.fashion,
  "baby-products": POOLS.baby,
  "toys-games": POOLS.toys,
  "health-wellness": POOLS.health,
  travel: POOLS.travel,
  "storage-lighting": POOLS.storage,
};

const PRODUCT_PRIMARY = {
  "electric-kettle": "photo-1585515320310-259814833e95",
  "air-fryer": "photo-1585515680365-986b5a5d267a",
  "bath-towel-set": "photo-1584622650111-993a426fbf0a",
  "dog-bed": "photo-1583511655852-d21ac8a622af",
  "yoga-mat": "photo-1592432670736-3299669ea351",
  "portable-led-projector": "photo-1478720568477-152d9b164e26",
  "modular-usb-c-hub": "photo-1625948515291-69613efd103f",
  "digital-photo-frame": "photo-1516035069371-29a1b244cc32",
  "ceramic-nonstick-skillet": "photo-1556910103-1c02745aae4d",
  "immersion-blender-pro": "photo-1556909114-f6e7ad7d5046",
  "linen-duvet-cover": "photo-1631049307264-da0ec9d70304",
  "bamboo-bath-mat": "photo-1507652313519-d4e9174996ca",
  "clay-mask-trio": "photo-1596755389378-c31d21fd1273",
  "mineral-lip-care-set": "photo-1570172619644-df0cb7bf0a08",
  "desk-cable-tray": "photo-1593062096039-9a26b09da705",
  "task-lamp-dimmable": "photo-1518455027359-f3f8164ba9bd",
  "canvas-weekend-tote": "photo-1590874103328-eac38a683ce7",
  "crossbody-sling-bag": "photo-1548036328-c9fa89d128fa",
  "activity-play-mat": "photo-1515488042361-ee00e5178171",
  "silicone-sippy-set": "photo-1555252337-59f4fe5e5c77",
  "magnetic-tile-set": "photo-1587654780291-39c9404d746b",
  "family-strategy-game": "photo-1606092195730-5d7b9af1efc5",
  "camping-lantern-rechargeable": "photo-1504280390367-361c6d9f38f4",
  "picnic-blanket-waterproof": "photo-1478131143081-80f7f84ca84d",
  "jump-rope-smart": "photo-1517836357463-d25dfeac3438",
  "packing-cubes-set": "photo-1469854523086-cc02fe5d8800",
  "neck-support-travel-pillow": "photo-1488646953014-85cb44e25828",
  "interactive-puzzle-feeder": "photo-1587300003388-59208bab869e",
  "weighted-eye-mask": "photo-1544367567-0f2fcb009e0b",
  "stretch-recovery-strap": "photo-1571019614242-c5c5dee9f50b",
  "underbed-storage-bins": "photo-1595428774223-ef52624120d2",
  "cordless-accent-lamp": "photo-1507473885765-e6ed057f782c",
  "stem-logic-kit": "photo-1558068710-1c8e0857584f",
  "world-map-puzzle": "photo-1566576912321-d58ddd7a6088",
};

const CATEGORY_IMAGES = {
  electronics: "photo-1498049794561-7780e7231661",
  "home-kitchen": "photo-1556911221-bff31c812bea",
  bathroom: "photo-1620626011764-996317b8d101",
  "educational-toys": "photo-1566576912321-d58ddd7a6088",
  "pet-supplies": "photo-1548199973-03cce0cfb87f",
  beauty: "photo-1612817288484-6f916006177a",
  "sports-outdoors": "photo-1504280390367-361c6d9f38f4",
  "office-supplies": "photo-1497366216548-37526070297c",
  "fashion-accessories": "photo-1553062407-98eeb64c6a62",
  "baby-products": "photo-1515488042361-ee00e5178171",
  "toys-games": "photo-1558068710-1c8e0857584f",
  "health-wellness": "photo-1506126613408-eca07ce68773",
  travel: "photo-1488646953014-85cb44e25828",
  "storage-lighting": "photo-1507473885765-e6ed057f782c",
};

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

function parseProducts() {
  const content = fs.readFileSync(path.join(ROOT, "data", "products.ts"), "utf8");
  const blocks = content.split(/\n  \{/);
  const products = [];

  for (const block of blocks.slice(1)) {
    const slug = block.match(/slug: "([^"]+)"/)?.[1];
    const categorySlug = block.match(/categorySlug: "([^"]+)"/)?.[1];
    if (slug && categorySlug) products.push({ slug, categorySlug });
  }

  return products;
}

function buildTargets() {
  const products = parseProducts();
  const targets = [];

  targets.push({ file: "hero/hero-1.jpg", width: 2000, photoId: POOLS.hero[0] });
  targets.push({ file: "hero/hero-cutout.jpg", width: 900, photoId: "photo-1555041169-4ebf927d8357" });
  targets.push({ file: "banners/about.jpg", width: 1600, photoId: "photo-1600210492486-724fe5c67fb0" });
  targets.push({ file: "banners/featured.jpg", width: 1600, photoId: "photo-1600607687644-c7171b42498b" });
  targets.push({ file: "banners/moment-morning.jpg", width: 1400, photoId: "photo-1493663284031-b7e3aefcae8e" });
  targets.push({ file: "banners/moment-work.jpg", width: 1400, photoId: "photo-1497366216548-37526070297c" });
  targets.push({ file: "banners/moment-weekend.jpg", width: 1400, photoId: "photo-1504280390367-361c6d9f38f4" });
  targets.push({ file: "banners/moment-space.jpg", width: 1400, photoId: "photo-1586023496775-813d975d5192" });
  targets.push({ file: "banners/moment-travel.jpg", width: 1400, photoId: "photo-1469854523086-cc02fe5d8800" });
  targets.push({ file: "banners/moment-family.jpg", width: 1400, photoId: "photo-1515488042361-ee00e5178171" });

  for (const [slug, photoId] of Object.entries(CATEGORY_IMAGES)) {
    targets.push({ file: `categories/${slug}.jpg`, width: 800, photoId });
  }

  for (const product of products) {
    const primaryId = PRODUCT_PRIMARY[product.slug];
    const pool = CATEGORY_SLUG_POOL[product.categorySlug] || POOLS.lifestyle;
    const secondaryId = pool.find((id) => id !== primaryId) || pool[1] || pool[0];

    targets.push({
      file: `products/${product.slug}-1.jpg`,
      width: 900,
      photoId: primaryId || pool[0],
      categorySlug: product.categorySlug,
    });
    targets.push({
      file: `products/${product.slug}-2.jpg`,
      width: 900,
      photoId: secondaryId,
      categorySlug: product.categorySlug,
    });
  }

  const reviewPool = [...POOLS.lifestyle, ...POOLS.electronics, ...POOLS.homeKitchen];
  for (let i = 1; i <= 8; i++) {
    targets.push({
      file: `reviews/review-${i}.jpg`,
      width: 600,
      photoId: reviewPool[i - 1] || reviewPool[0],
    });
  }

  return targets;
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "PepperEnterprisesLLC/1.0 (image-setup)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error("File too small");
  return buf;
}

function getFallbackPool() {
  return [...new Set(Object.values(POOLS).flat())];
}

async function main() {
  const targets = buildTargets();
  console.log(`Downloading ${targets.length} Unsplash images...\n`);

  const usedPhotoIds = new Set();
  const usedHashes = new Set();
  const fallbackPool = getFallbackPool();
  let fallbackIndex = 0;

  const getFallback = (exclude) => {
    while (fallbackIndex < fallbackPool.length) {
      const id = fallbackPool[fallbackIndex++];
      if (!usedPhotoIds.has(id) && id !== exclude) return id;
    }
    return null;
  };

  let success = 0;
  let failed = 0;

  for (const target of targets) {
    const dest = path.join(PUBLIC, target.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    let saved = false;
    const tryIds = [target.photoId, getFallback(target.photoId)].filter(Boolean);

    for (const photoId of tryIds) {
      if (usedPhotoIds.has(photoId)) continue;

      try {
        const buf = await download(unsplashUrl(photoId, target.width));
        const hash = crypto.createHash("sha256").update(buf).digest("hex");

        if (usedHashes.has(hash)) {
          console.warn(`  skip duplicate: ${target.file}`);
          usedPhotoIds.add(photoId);
          continue;
        }

        fs.writeFileSync(dest, buf);
        usedPhotoIds.add(photoId);
        usedHashes.add(hash);
        saved = true;
        success++;
        console.log(`✓ ${target.file} ← ${photoId}`);
        break;
      } catch (err) {
        console.warn(`  retry ${target.file} (${photoId}): ${err.message}`);
      }
    }

    if (!saved) {
      for (let attempt = 0; attempt < 20 && !saved; attempt++) {
        const photoId = getFallback();
        if (!photoId || usedPhotoIds.has(photoId)) continue;

        try {
          const buf = await download(unsplashUrl(photoId, target.width));
          const hash = crypto.createHash("sha256").update(buf).digest("hex");
          if (usedHashes.has(hash)) continue;

          fs.writeFileSync(dest, buf);
          usedPhotoIds.add(photoId);
          usedHashes.add(hash);
          saved = true;
          success++;
          console.log(`✓ ${target.file} ← ${photoId} (fallback)`);
        } catch {
          /* continue */
        }
      }
    }

    if (!saved) {
      failed++;
      console.error(`✗ failed: ${target.file}`);
    }
  }

  console.log(`\nDone: ${success} downloaded, ${failed} failed, ${usedPhotoIds.size} unique photos`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
