import logo from './assets/arogyalogo.png';
import productImage from './assets/arogyabox.png';

function App() {
  return (
    <div className="bg-[#ECECE6] min-h-screen text-gray-800">

      {/* HEADER */}
      <header className="bg-[#0C3D20] border-b border-[#23232133]">
        <div className="h-[96px] px-6 flex items-center justify-between">

          {/* Logo */}
          <img src={logo} alt="Arogyapoint" className="w-[150px]" />

          {/* Search */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-[520px]">
              <input
                className="w-full h-[40px] rounded-md px-4 pr-10 text-sm"
                placeholder="Search Products, Categories, Brands and More"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2">🔍</span>
            </div>
          </div>

          {/* Admin */}
          <button className="border border-white text-white px-5 py-2 rounded-md text-sm">
            ADMIN
          </button>
        </div>
      </header>

      {/* BODY */}
      <div className="flex">

        {/* SIDEBAR */}
        <aside className="w-[260px] bg-white border-r border-[#23232133] min-h-[calc(100vh-96px)]">
          <nav className="p-4 space-y-2 text-sm">
            <div className="px-3 py-2 text-gray-500">DASHBOARD</div>
            <a className="px-3 py-2 rounded bg-green-600 text-white">ALL PRODUCTS</a>
            <a className="block px-3 py-2 hover:bg-gray-100">COUPON</a>
            <a className="block px-3 py-2 hover:bg-gray-100">ADD NEW PRODUCT</a>
            <a className="block px-3 py-2 hover:bg-gray-100">ORDER LIST</a>
            <a className="block px-3 py-2 hover:bg-gray-100">CUSTOMER</a>
            <a className="block px-3 py-2 hover:bg-gray-100">STOCK LIST</a>
            <a className="block px-3 py-2 hover:bg-gray-100">RETURNS</a>

            <div className="mt-6 text-xs uppercase text-gray-400">Categories</div>
            <a className="block px-3 py-2 hover:bg-gray-100">Food</a>
            <a className="block px-3 py-2 hover:bg-gray-100">Beverage</a>
            <a className="block px-3 py-2 hover:bg-gray-100">Tea Product</a>
            <a className="block px-3 py-2 hover:bg-gray-100">Coffee Product</a>
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-6">

          {/* PAGE TITLE */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold">Product Details</h1>
            <p className="text-sm text-gray-600">
              Home &gt; All Products &gt; Product Details
            </p>
          </div>

          {/* PRODUCT CARD */}
          <div className="w-[1108px] bg-white rounded-[16px] p-[24px] flex flex-col gap-[40px]">

            {/* INNER FRAME */}
            <div className="w-[1060px] flex gap-[47px]">

              {/* LEFT PANEL */}
              <div className="w-[556px] flex flex-col gap-[24px]">

                <div>
                  <label className="text-sm font-medium">Product Name</label>
                  <input className="w-full h-10 border rounded-md px-3 mt-1" />
                </div>

                <div>
                  <label className="text-sm font-medium">Description</label>
                  <textarea className="w-full h-32 border rounded-md px-3 py-2 mt-1" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">SKU</label>
                    <input className="w-full h-10 border rounded-md px-3 mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Stock Quantity</label>
                    <input className="w-full h-10 border rounded-md px-3 mt-1" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Regular Price</label>
                    <input className="w-full h-10 border rounded-md px-3 mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Sale Price</label>
                    <input className="w-full h-10 border rounded-md px-3 mt-1" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Tag</label>
                  <div className="flex gap-2 mt-2">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Lorem</span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Lorem</span>
                  </div>
                </div>
              </div>

              {/* RIGHT PANEL */}
              <div className="w-[457px] h-[1152px] flex flex-col gap-[24px]">

                {/* IMAGE SECTION */}
                <div className="w-[457px] h-[444px] p-[8px] bg-[#FAFAFA] rounded-[16px]">
                  <div className="w-[441px] h-[428px] bg-[#00000033] rounded-[8px] overflow-hidden">
                    <img
                      src={productImage}
                      alt="Product"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* UPLOAD SECTION */}
                <div className="w-[457px] border-2 border-dashed rounded-[16px] p-6 text-center text-gray-400">
                  Drop your image here or browse
                  <div className="text-xs mt-1">jpeg, png are allowed</div>
                </div>

                {/* BUTTON FRAME */}
                <div className="w-[457px] h-[48px] flex gap-[16px] mt-auto">
                  <button className="bg-green-600 text-white px-6 rounded h-full">
                    UPDATE
                  </button>
                  <button className="bg-red-600 text-white px-6 rounded h-full">
                    DELETE
                  </button>
                  <button className="border px-6 rounded h-full">
                    CANCEL
                  </button>
                </div>

              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
