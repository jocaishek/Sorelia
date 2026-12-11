import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
import { CARD, WALLET } from "@/lib/sample";
import { CardDetail } from "./card-detail";

export function generateStaticParams() {
  return WALLET.map((c) => ({ id: c.id }));
}

export default async function CardPage({ params }: PageProps<"/card/[id]">) {
  const { id } = await params;
  if (!CARD[id]) notFound();
  return (
    <Shell>
      <CardDetail id={id} />
    </Shell>
  );
}
