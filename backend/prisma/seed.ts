import { PrismaClient, UserRole, VendorStatus } from "@prisma/client";
import { hashPassword } from "../src/utils/password.js";
import { slugify } from "../src/utils/slug.js";

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: "admin@exhibition.local" },
    update: {},
    create: {
      name: "Platform Admin",
      email: "admin@exhibition.local",
      passwordHash: await hashPassword("Admin@123"),
      role: UserRole.SUPER_ADMIN,
      isEmailVerified: true
    }
  });

  const category = await prisma.category.upsert({
    where: { slug: "industrial-tech" },
    update: {},
    create: {
      name: "Industrial Tech",
      slug: "industrial-tech",
      description: "Booth technology and hardware"
    }
  });

  const vendorUser = await prisma.user.upsert({
    where: { email: "vendor@exhibition.local" },
    update: {},
    create: {
      name: "Aurora Owner",
      email: "vendor@exhibition.local",
      passwordHash: await hashPassword("Vendor@123"),
      role: UserRole.VENDOR,
      isEmailVerified: true
    }
  });

  const vendor = await prisma.vendor.upsert({
    where: { userId: vendorUser.id },
    update: {},
    create: {
      userId: vendorUser.id,
      brandName: "Aurora Living",
      slug: slugify("Aurora Living"),
      description: "Premium lifestyle booth experience.",
      contactEmail: "sales@auroraliving.example",
      contactPhone: "+919999999999",
      categoryId: category.id,
      status: VendorStatus.APPROVED,
      approvedAt: new Date(),
      featured: true
    }
  });

  await prisma.subscription.upsert({
    where: { vendorId: vendor.id },
    update: {},
    create: {
      vendorId: vendor.id,
      tier: "PREMIUM"
    }
  });

  const exhibition = await prisma.exhibition.upsert({
    where: { slug: slugify("Aurora Living Booth") },
    update: {},
    create: {
      vendorId: vendor.id,
      title: "Aurora Living Booth",
      slug: slugify("Aurora Living Booth"),
      summary: "Discover premium presentation concepts.",
      themeJson: {
        palette: ["#1f3a33", "#f5efe4", "#d97757"]
      },
      featuredProductIds: [],
      published: true
    }
  });

  await prisma.product.upsert({
    where: { sku: "AUR-EXPO-001" },
    update: {},
    create: {
      vendorId: vendor.id,
      categoryId: category.id,
      name: "Immersive Display Wall",
      slug: slugify("Immersive Display Wall AUR-EXPO-001"),
      description: "Premium modular exhibition display wall.",
      specifications: {
        material: "Alloy",
        size: "12x8 ft"
      },
      sku: "AUR-EXPO-001",
      tags: ["display", "immersive"],
      imageUrls: [],
      stockStatus: "IN_STOCK",
      ctaType: "ENQUIRE",
      featured: true
    }
  });

  console.info("Seed complete", { admin: admin.email, vendor: vendor.brandName, exhibition: exhibition.title });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

