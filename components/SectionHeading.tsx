export default function SectionHeading({
  title,
  accent,
  description,
}: {
  title: string;
  accent: string;
  description: string;
}) {
  return (
    <>
      <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
        {title} <span className="text-gradient">{accent}</span>
      </h2>
      <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
        {description}
      </p>
    </>
  );
}
