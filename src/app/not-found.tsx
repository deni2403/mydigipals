import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-28 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink">
        This page wandered off
      </h1>
      <p className="mt-3 max-w-md text-muted">
        We couldn&apos;t find the page you&apos;re looking for. It may have
        moved or never existed.
      </p>
      <div className="mt-8">
        <Button href="/">Back to home</Button>
      </div>
    </Container>
  );
}
