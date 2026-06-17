'use client';

export default function TablesSection() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-4">
      <div
        className="bg-[#041427]
        border border-[#17345f]
        rounded-xl p-4"
      >
        <h2 className="font-semibold mb-4">
          Top Selling Products
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between">
            <div>
              <p>Acetone</p>
              <span className="text-[12px] text-gray-400">
                Pack Size: 500 ml
              </span>
            </div>

            <p className="font-bold">1,245</p>
          </div>

          <div className="flex justify-between">
            <div>
              <p>Sodium Hydroxide</p>

              <span className="text-[12px] text-gray-400">
                Pack Size: 500 gm
              </span>
            </div>

            <p className="font-bold">980</p>
          </div>
        </div>
      </div>

      <div
        className="bg-[#041427]
        border border-[#17345f]
        rounded-xl p-4"
      >
        <h2 className="font-semibold mb-4">
          Recent Orders
        </h2>

        <div className="space-y-4">
          <div className="border-b border-[#17345f] pb-3">
            <p className="text-[#0b5cff]">
              SC-ORD-2026-001234
            </p>

            <p className="text-[12px] text-gray-400">
              Demo User
            </p>
          </div>

          <div className="border-b border-[#17345f] pb-3">
            <p className="text-[#0b5cff]">
              SC-ORD-2026-001233
            </p>

            <p className="text-[12px] text-gray-400">
              Rajesh Chemicals
            </p>
          </div>
        </div>
      </div>

      {/* <div
        className="bg-[#041427]
        border border-[#17345f]
        rounded-xl p-4"
      >
        <h2 className="font-semibold mb-4">
          Recent Enquiries
        </h2>

        <div className="space-y-4">
          <div>
            <p>Inquiry about HPLC Grade Acetonitrile</p>

            <span className="text-[12px] text-gray-400">
              info@labtech.com
            </span>
          </div>

          <div>
            <p>Bulk requirement of Sodium Hydroxide</p>

            <span className="text-[12px] text-gray-400">
              purchase@chemsupply.in
            </span>
          </div>
        </div>
      </div> */}
    </div>
  );
}