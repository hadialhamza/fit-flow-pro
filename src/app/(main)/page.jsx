import HomeClient from "../../components/modules/home/HomeClient";

export const metadata = {
  title: "FitFlow Pro — Train Smarter, Track Better, Transform Faster",
  description:
    "FitFlow Pro combines intelligent tracking, data-driven insights, and personalized planning to help you achieve your fitness goals.",
};

async function getDynamicContent() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/content`, {
      next: { tags: ["homepageContent"] },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.error("Failed to fetch dynamic content:", error);
    return null;
  }
}

export default async function Home() {
  const content = await getDynamicContent();

  return <HomeClient initialData={content} />;
}
