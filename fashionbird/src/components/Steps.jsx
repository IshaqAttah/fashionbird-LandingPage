export default function Steps({ vendor = false }) {
  const steps = vendor
    ? [
        ["1", "Scan or tap", "Point your camera at the QR code below or tap the App Store / Google Play button."],
        ["2", "Download free", "Install the Fashionbird app in seconds. It's completely free to download."],
        ["3", "Upload your first product", "Tap the camera icon, photograph your product, fill in the details, and go live immediately."],
      ]
    : [
        ["1", "Scan or tap", "Point your camera at the QR code below or tap the App Store / Google Play button."],
        ["2", "Download free", "Install the Fashionbird app in seconds. It's completely free to download."],
        ["3", "Start shopping", "Browse thousands of styles, try on outfits virtually, and checkout in one tap."],
      ];

  return (
    <section id="steps" className="bg-white py-20">
      <div className="container-page">
        <p className="text-center text-[9px] font-bold uppercase tracking-widest text-brand">
          {vendor ? "Getting started" : "3 simple steps"}
        </p>
        <h2 className="mx-auto mt-2 max-w-xl text-center text-2xl font-extrabold leading-tight sm:text-3xl">
          {vendor
            ? "You're 3 steps away from managing your store on mobile."
            : "Download and start shopping in under 2 minutes."}
        </h2>

        <div className="relative mt-12 grid gap-10 md:grid-cols-3">
          {steps.map(([number, title, text], index) => (
            <div key={number} className="relative text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {number}
              </div>
              {index < 2 && (
                <div className="absolute left-[100%] top-5 hidden h-px w-[12%] bg-black/10 md:block" />
              )}
              <h3 className="mt-5 text-sm font-extrabold">{title}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-xs leading-5 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}