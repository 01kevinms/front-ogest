import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-8xl font-bold text-blue-500">404</h1>

      <h2 className="mt-4 text-2xl font-semibold">
        Página não encontrada
      </h2>

      <p className="mt-2 text-gray-500 max-w-md">
        A página que você está procurando não existe, foi removida
        ou o endereço informado está incorreto.
      </p>

      <Link
        href="/"
        className="mt-6 rounded-lg bg-blue-500 px-6 py-3 text-white transition hover:bg-blue-600"
      >
        Voltar para a Home
      </Link>
    </main>
  );
}