// The top of every page but the homepage: heading and intro, with a photo
// beside them where the page has one.
export default function PageHeader({ heading, photo, children }) {
  return (
    <header className="bg-cream">
      <div
        className={`container-custom py-10 md:py-16 ${
          photo ? 'grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16' : ''
        }`}
      >
        <div className="max-w-3xl">
          <h1>{heading}</h1>
          {children && <div className="lead mt-6 space-y-4 text-muted">{children}</div>}
        </div>
        {photo && (
          <div className="step-photo">
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className="aspect-[4/3] w-full object-cover object-[50%_30%]"
            />
          </div>
        )}
      </div>
    </header>
  );
}
