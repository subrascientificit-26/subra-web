'use client';

export default function Footer() {
  return (
    <footer
      className="
        fixed bottom-0 right-0 left-0
        lg:left-[250px]
        z-40

        h-[70px]

        bg-[#020817]/95
        backdrop-blur-md

        border-t border-[#11213b]

        px-4 lg:px-6

        flex items-center
      "
    >
      <div
        className="
          w-full
          flex flex-col xl:flex-row
          items-center justify-between
          gap-2
        "
      >
        {/* LEFT */}

        <div>
          <p
            className="
              text-[12px]
              text-[#aebbd1]
              text-center xl:text-left
            "
          >
            © {new Date().getFullYear()} Patient CATALOGUE. All Rights Reserved.
          </p>

          <p
            className="
              text-[11px]
              text-[#7f91ad]
              mt-1
              text-center xl:text-left
            "
          >
            Patient Scientific Company,
            Puducherry - 605 005.
          </p>
        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-4">
          <button
            className="
              text-[12px]
              text-[#c7d2e3]
              hover:text-[#0b5cff]
              transition-all
            "
          >
            Privacy Policy
          </button>

          <div className="w-[1px] h-[12px] bg-[#35527c]" />

          <button
            className="
              text-[12px]
              text-[#c7d2e3]
              hover:text-[#0b5cff]
              transition-all
            "
          >
            Terms & Conditions
          </button>
        </div>
      </div>
    </footer>
  );
}