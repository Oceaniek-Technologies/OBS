export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">Document Not Found</h1>
      <p className="mb-8">The document you are looking for does not exist or has been removed.</p>
      <a href="/ship" className="text-blue-600 hover:underline">
        Search for another document
      </a>
    </div>
  )
}
