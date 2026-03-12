"use server";

import { revalidateTag } from "next/cache";

export async function revalidateHomepageContent() {
  revalidateTag("homepageContent", "max");
}
