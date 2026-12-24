import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p lang="bs" className="bs text-5xl font-semibold sm:text-6xl">Nema te stranice.</p>
      <p className="mt-4 text-xl text-muted">
        That means “there is no such page”, and it is a free lesson: <span lang="bs" className="bs">nema</span> takes the genitive.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Go to the home page</Link>
        <Link href="/grammar/genitive" className="btn btn-secondary">Read about the genitive</Link>
      </div>
    </div>
  );
}
