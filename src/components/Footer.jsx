export function Footer(){
    return (
      <footer className="bg-white text-gray-400 py-3 border-t-1 border-gray-200">
        <div className="px-16 block sm:flex justify-between justify-items-center items-center text-center text-sm">
          <div className="mb-2 sm:mb-0">
            &copy; 2025 Guzupuzu Wallet. All rights reserved.
          </div>

          <div className="flex items-center gap-4 mb-2 sm:mb-0">
            <a
              href="https://github.com/Devrikh/guzWalletAdapter"
              target="_blank"
              className="hover:text-black transition-colors"
            >
              {/* <!-- GitHub Icon --> */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.263.82-.583v-2.234c-3.338.726-4.033-1.415-4.033-1.415-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.238 1.84 1.238 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.984-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.29-1.552 3.296-1.23 3.296-1.23.655 1.653.243 2.873.12 3.176.77.84 1.236 1.91 1.236 3.22 0 4.61-2.807 5.624-5.48 5.921.43.37.814 1.096.814 2.21v3.276c0 .322.216.698.824.58C20.565 21.796 24 17.298 24 12c0-6.63-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://github.com/Devrikh/guzWalletAdapter/blob/main/README.md"
              target="_blank"
              className="hover:text-black transition-colors"
            >
              {/* <!-- Docs Icon --> */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    );


}