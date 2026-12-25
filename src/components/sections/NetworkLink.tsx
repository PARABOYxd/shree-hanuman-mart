import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NETWORK_PATH, isNetworkPublished } from "@/lib/partners";
import { Container } from "@/components/shared/Container";

/** One-line link to /our-network; renders nothing until that page is published. */
export function NetworkLink() {
  if (!isNetworkPublished()) return null;
  return (
    <Container className="py-6">
      <Link href={NETWORK_PATH} prefetch={false} className="inline-flex items-center gap-2 font-semibold text-accent-strong hover:underline">
        See the clients, recyclers and transporters we work with
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </Container>
  );
}
