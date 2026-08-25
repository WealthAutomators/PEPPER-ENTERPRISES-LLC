import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  const [featured, ...rest] = testimonials;

  return (
    <section className="py-14 md:py-16">
      <Container>
        <div className="mb-8">
          <h2 className="font-display text-4xl text-charcoal md:text-5xl">GOOD WORDS FROM GOOD PEOPLE</h2>
          <p className="mt-2 text-muted-foreground">Fresh notes from shoppers who found something they liked.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {featured && (
            <div className="rounded-2xl border border-border bg-card p-8 lg:col-span-5 lg:p-10">
              <StarRating rating={featured.rating} showCount={false} size="md" />
              <p className="mt-6 font-heading text-xl leading-relaxed text-charcoal md:text-2xl">
                &ldquo;{featured.text}&rdquo;
              </p>
              <p className="mt-8 text-sm font-semibold">{featured.name}</p>
              <p className="text-xs text-muted-foreground">{featured.location}</p>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {rest.slice(0, 4).map((t) => (
              <div key={t.id} className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
