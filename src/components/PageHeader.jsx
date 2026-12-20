// The green band with the page heading, at the top of every page but the homepage.
export default function PageHeader({ heading, children }) {
  return (
    <header className="bg-primary text-white">
      <div className="container-custom py-12 md:py-20">
        <div className="max-w-4xl">
          <h1>{heading}</h1>
          {children && <div className="mt-6 space-y-4 text-xl">{children}</div>}
        </div>
      </div>
    </header>
  );
}
