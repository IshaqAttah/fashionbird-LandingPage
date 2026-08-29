import { BarChart3, Heart, Search, ShoppingBag, UserRound } from "lucide-react";

function ScreenHeader({ title = "Fashionbird" }) {
  return (
    <div className="flex items-center justify-between px-3 pt-3">
      <div className="flex items-center gap-1.5">
        <div className="h-5 w-5 rounded-full bg-brand/20" />
        <span className="text-[7px] font-bold">{title}</span>
      </div>
      <div className="flex gap-1">
        <span className="h-4 w-4 rounded-full bg-brand/10" />
        <span className="h-4 w-4 rounded-full bg-brand/10" />
      </div>
    </div>
  );
}

function ProductCards() {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="overflow-hidden rounded-md bg-[#f4ece8]">
          <div className="h-16 bg-gradient-to-br from-[#a86d51] via-[#f0d0b8] to-[#6d392d]" />
          <div className="p-1.5">
            <div className="h-1.5 w-12 rounded bg-[#5d5451]" />
            <div className="mt-1 h-1.5 w-8 rounded bg-brand/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ShopperScreen({ type = "home" }) {
  return (
    <div className="h-full rounded-[26px] bg-[#fffaf8] text-[#3c3431]">
      <ScreenHeader />
      {type === "home" && (
        <div className="px-3 pt-3">
          <div className="flex items-center gap-1 rounded-full bg-white px-2 py-1.5 shadow-sm">
            <Search size={8} />
            <span className="text-[6px] text-gray-400">Search styles, occasions, designers...</span>
          </div>
          <div className="mt-3 rounded-lg bg-[#722617] p-3 text-white">
            <p className="text-[6px] uppercase opacity-70">Fashionbird AI</p>
            <p className="mt-1 text-[9px] font-bold">Fresh drops from Africa's designers</p>
            <button className="mt-2 rounded bg-white/20 px-2 py-1 text-[6px]">Shop Now</button>
          </div>
          <p className="mt-3 text-[8px] font-bold">Shop by Categories</p>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {["Women", "Men", "Kids"].map((x) => (
              <div key={x} className="rounded-md bg-[#ead6cc] px-1 py-3 text-center text-[6px] font-semibold">
                {x}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[8px] font-bold">Trending Now</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <div className="h-14 rounded-md bg-gradient-to-br from-[#b67a61] to-[#4d2a22]" />
            <div className="h-14 rounded-md bg-gradient-to-br from-[#d9c2ad] to-[#6f4133]" />
          </div>
        </div>
      )}

      {type === "cart" && (
        <div className="px-3 pt-3">
          <p className="mb-3 text-[11px] font-bold">My Cart</p>
          {["Classic Ankara Set", "Linen Shirt", "Leather Tote"].map((item, i) => (
            <div key={item} className="mb-2 flex gap-2 rounded-lg bg-white p-2 shadow-sm">
              <div className="h-12 w-10 rounded bg-[#dbc2af]" />
              <div className="flex-1">
                <p className="text-[7px] font-bold">{item}</p>
                <p className="mt-1 text-[6px] text-gray-400">Size M · Qty 1</p>
                <p className="mt-2 text-[7px] font-bold text-brand">₦{(18000 + i * 7000).toLocaleString()}</p>
              </div>
            </div>
          ))}
          <div className="mt-3 rounded-lg bg-brand px-3 py-2 text-center text-[7px] font-bold text-white">Continue Shopping</div>
        </div>
      )}

      {type === "tryon" && (
        <div className="px-2 pt-3">
          <p className="text-[9px] font-bold">AI Try-on</p>
          <div className="mt-2 h-36 rounded-xl bg-gradient-to-b from-[#d9c6bb] to-[#7c5042]">
            <div className="mx-auto mt-4 h-24 w-14 rounded-t-[40%] bg-[#1e1e1e]" />
          </div>
          <p className="mt-2 text-[7px] font-semibold">Modern African Collection</p>
          <div className="mt-2 flex gap-1">
            {[1, 2, 3].map((x) => <div key={x} className="h-9 flex-1 rounded bg-[#e5d3c8]" />)}
          </div>
        </div>
      )}

      {type === "orders" && (
        <div className="px-3 pt-3">
          <p className="text-[10px] font-bold">My Orders</p>
          {[1, 2, 3].map((x) => (
            <div key={x} className="mt-2 rounded-lg bg-white p-2 shadow-sm">
              <div className="flex justify-between text-[6px] font-bold">
                <span>Order #FB-00{x}</span>
                <span className="text-brand">Delivered</span>
              </div>
              <div className="mt-2 flex gap-2">
                <div className="h-9 w-8 rounded bg-[#d8b8a6]" />
                <div>
                  <p className="text-[7px] font-semibold">Fashionbird essentials</p>
                  <p className="mt-1 text-[6px] text-gray-400">₦32,000 · 2 items</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="absolute bottom-2 left-2 right-2 flex justify-around rounded-xl bg-white px-2 py-2 shadow">
        <ShoppingBag size={10} />
        <Heart size={10} />
        <UserRound size={10} />
      </div>
    </div>
  );
}

function VendorScreen({ type = "dashboard" }) {
  return (
    <div className="h-full rounded-[26px] bg-[#fffaf8] text-[#3c3431]">
      <ScreenHeader title="Hello Abigail!" />
      <div className="px-3 pt-3">
        {type === "dashboard" && (
          <>
            <div className="rounded-lg bg-brand p-3 text-white">
              <p className="text-[6px] opacity-70">Total revenue earned</p>
              <p className="mt-1 text-[12px] font-extrabold">₦657,908.98</p>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {[
                ["Total Orders", "100"],
                ["Product Sold", "200"],
                ["New Customers", "100"],
                ["Products Active", "200"],
              ].map(([a, b]) => (
                <div key={a} className="rounded-md bg-white p-2 shadow-sm">
                  <p className="text-[5px] text-gray-400">{a}</p>
                  <p className="text-[9px] font-bold">{b}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[7px] font-bold">Performance Analytics</p>
            <div className="mt-1 flex h-24 items-end gap-1 rounded-lg bg-white p-2 shadow-sm">
              {[40, 62, 48, 70, 52, 82, 65].map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-[#e7b7aa]" style={{ height: `${h}%` }} />
              ))}
            </div>
          </>
        )}

        {type === "products" && (
          <>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[10px] font-bold">Products</p>
              <span className="rounded-full bg-brand px-2 py-1 text-[5px] text-white">Add Product</span>
            </div>
            <ProductCards />
          </>
        )}

        {type === "inventory" && (
          <>
            <p className="text-[10px] font-bold">Inventory</p>
            {[1, 2, 3, 4].map((x) => (
              <div key={x} className="mt-2 flex items-center gap-2 rounded-lg bg-white p-2 shadow-sm">
                <div className="h-9 w-8 rounded bg-[#d8b8a6]" />
                <div className="flex-1">
                  <p className="text-[6px] font-bold">African Dress Collection</p>
                  <p className="text-[5px] text-gray-400">Stock: {20 - x}</p>
                </div>
                <span className="rounded bg-[#f7d5cd] px-1 py-1 text-[5px] text-brand">Low</span>
              </div>
            ))}
          </>
        )}

        {type === "analytics" && (
          <>
            <div className="flex justify-between">
              <p className="text-[10px] font-bold">Analytics</p>
              <BarChart3 size={11} className="text-brand" />
            </div>
            <div className="mt-3 h-28 rounded-lg bg-white p-3 shadow-sm">
              <div className="flex h-full items-end gap-1">
                {[30, 55, 45, 72, 62, 85, 68, 92].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-[#e4ad9f]" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="mt-2 h-20 rounded-lg bg-white p-3 shadow-sm">
              <p className="text-[6px] font-bold">Product sales</p>
              <div className="mt-3 h-1.5 w-4/5 rounded bg-[#e8c8bf]" />
              <div className="mt-2 h-1.5 w-3/5 rounded bg-[#e8c8bf]" />
              <div className="mt-2 h-1.5 w-2/5 rounded bg-[#e8c8bf]" />
            </div>
          </>
        )}

        {type === "notifications" && (
          <>
            <p className="text-[10px] font-bold">Notifications</p>
            {["Order received", "Stock running low", "New customer", "Payment received", "Product approved"].map((x, i) => (
              <div key={x} className="mt-2 flex gap-2 rounded-lg bg-white p-2 shadow-sm">
                <div className="h-5 w-5 rounded-full bg-[#f6d5ce]" />
                <div>
                  <p className="text-[6px] font-bold">{x}</p>
                  <p className="mt-1 text-[5px] text-gray-400">A few minutes ago</p>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default function PhoneMockup({
  variant = "shopper",
  type = "home",
  size = "md",
  className = "",
}) {
  const sizes = {
    sm: "w-[132px] h-[270px]",
    md: "w-[180px] h-[365px]",
    lg: "w-[220px] h-[445px]",
  };

  return (
    <div className={`relative rounded-[35px] border-[7px] border-[#242424] bg-[#111] p-1.5 ${sizes[size]} phone-shadow ${className}`}>
      <div className="absolute left-1/2 top-1.5 z-10 h-3 w-14 -translate-x-1/2 rounded-full bg-[#242424]" />
      {variant === "shopper" ? <ShopperScreen type={type} /> : <VendorScreen type={type} />}
    </div>
  );
}