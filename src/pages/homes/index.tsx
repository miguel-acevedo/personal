import Layout from "@/components/Layout";
import { HOMES } from "@/lib/homes";

export default function HomesIndex() {
  return (
    <Layout title="Homes">
      <h1 className="text-3xl font-semibold tracking-tight mb-8">Homes</h1>
      <ul className="grid gap-8 sm:grid-cols-2">
        {HOMES.map((home) => (
          <li key={home.slug}>
            {/* Plain <a>: the tours are static HTML files, not Next pages. */}
            <a href={home.href} className="group block">
              {home.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={home.image}
                  alt={home.title}
                  className="w-full aspect-[16/10] object-cover rounded-md border mb-3 transition-opacity group-hover:opacity-90"
                />
              )}
              <h2 className="text-lg font-medium group-hover:underline">
                {home.title}
              </h2>
              {home.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {home.description}
                </p>
              )}
            </a>
            <div className="mt-2 flex gap-4 text-sm">
              <a href={home.href} className="underline underline-offset-4">
                3D tour
              </a>
              {home.film && (
                <a href={home.film} className="underline underline-offset-4">
                  Watch film
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
