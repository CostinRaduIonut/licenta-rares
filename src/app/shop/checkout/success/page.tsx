import { Navbar, Footer } from "@/components";

export default function CheckoutPageSucces() {
  return (
    <>
      <Navbar />
      <div className="relative min-h-screen w-full bg-gradient-to-r from-yellow-800 via-amber-900 to-brown-900">
        <header className="grid min-h-[49rem] px-8">
          <div className="container mx-auto mt-32 grid h-full w-full grid-cols-1 place-items-center lg:mt-14 lg:grid-cols-2">
            <div className="col-span-1 text-center lg:text-left">
              <div className="mb-4 font-extrabold text-white text-5xl">
                Mulțumim pentru comanda ta!
              </div>
              <div className="mb-7 text-white/90 text-lg md:pr-16 xl:pr-28">
                Comanda ta a fost procesată cu succes.
              </div>
              <div className="mb-4 text-white/80 text-base">
                Ne bucurăm că ai ales produsele noastre. Vei primi confirmarea
                pe email în curând.
              </div>
            </div>

            {/* Imagine decorativă */}
            <div className="col-span-1 my-20 w-1/2 h-auto mx-auto max-h-[30rem] -translate-y-32 md:max-h-[36rem] lg:my-0 lg:ml-auto lg:max-h-[40rem] lg:translate-y-0">
              <img
                src="/image/corn.png"
                alt="produs cofetarie"
                className="w-full h-auto"
              />
            </div>
          </div>
        </header>

        {/* Card mesaj secundar */}
        <div className="mx-8 lg:mx-16 -mt-24 rounded-xl bg-white p-8 md:p-14 shadow-md text-center">
          <div className="mb-3 text-3xl font-semibold text-blue-gray-900">
            Ne bucurăm să te avem ca client!
          </div>
          <div className="font-normal text-gray-600 lg:w-8/12 mx-auto">
            Dacă ai întrebări sau ai nevoie de suport, echipa noastră este aici
            pentru tine. Mulțumim că ai ales produsele noastre și sperăm să te
            revedem curând!
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
