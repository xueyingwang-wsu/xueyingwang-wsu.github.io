import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-7xl font-bold text-crimson dark:text-crimson-light">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-charcoal dark:text-offwhite">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-charcoal/65 dark:text-offwhite/65">
        The page you are looking for does not exist or may have moved.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Return home</ButtonLink>
      </div>
    </Container>
  );
}
