import PhoneMockup from "./PhoneMockup";

export default function PhoneShowcase({ vendor = false }) {
  const screens = vendor
    ? ["products", "inventory", "dashboard", "analytics", "notifications"]
    : ["home", "cart", "tryon", "orders", "home"];

  return (
    <section className="overflow-hidden bg-[#171717] py-16 text-white">
      <div className="container-page">
        <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
          A closer look at the {vendor ? "vendor app" : "app"}
        </h2>

        <div className="mt-10 flex items-end justify-center gap-3 sm:gap-5">
          {screens.map((screen, index) => (
            <PhoneMockup
              key={`${screen}-${index}`}
              variant={vendor ? "vendor" : "shopper"}
              type={screen}
              size={index === 2 ? "lg" : "sm"}
              className={`shrink-0 ${index === 0 || index === 4 ? "hidden sm:block" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}