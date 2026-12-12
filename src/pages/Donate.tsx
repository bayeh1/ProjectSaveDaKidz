import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { config } from '../config';
import { donateContent } from '../content/donate';

const payments = config.alternativePayments;
const { header, card, disclaimer, statBadges, about } = donateContent;

export default function Donate() {
  return (
    <>
      <Navbar />

      {/* Page Header */}
      <header className="gradient-bg text-white">
        <div className="container mx-auto px-4 py-10 md:py-16 text-center">
          <div className="mx-auto max-w-xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">{header.heading}</h1>
            <p className="text-xl opacity-90">
              {header.subheading}
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-3 md:px-4 py-8 md:py-12">
        <div className="mx-auto max-w-lg">

          {/* Donation Card */}
          <section className="donation-card bg-white rounded-2xl p-6 md:p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">{card.heading}</h2>

            <p className="text-center text-gray-500 text-sm mb-3 font-medium">{card.methodsLabel}</p>
            <div className="flex flex-col gap-3">
              {payments.cashApp.enabled && (
                <a
                  href={payments.cashApp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-donate flex items-center justify-center gap-2 w-full py-4 px-4 rounded-lg font-bold text-white text-xl"
                  style={{ backgroundColor: '#00D632' }}
                >
                  <span>$</span> CashApp — {payments.cashApp.cashtag}
                </a>
              )}
              {payments.venmo.enabled && (
                <a
                  href={payments.venmo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-donate flex items-center justify-center gap-2 w-full py-4 px-4 rounded-lg font-bold text-white text-xl"
                  style={{ backgroundColor: '#008CFF' }}
                >
                  Venmo
                </a>
              )}
              {payments.momo.enabled && (
                <a
                  href={payments.momo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-donate flex items-center justify-center gap-2 w-full py-4 px-4 rounded-lg font-bold text-xl"
                  style={{ backgroundColor: '#FFCC00', color: '#1f2937' }}
                >
                  MoMo — Ghana Mobile Money
                </a>
              )}
            </div>

            <p className="text-center text-gray-500 text-sm mt-4">
              {card.secureNote}
            </p>

            {/* Disclaimer */}
            <div className="mt-4 p-3 rounded-lg border" style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }}>
              <p className="text-sm text-gray-700 text-center mb-0">
                <strong>Note:</strong> {disclaimer}
              </p>
            </div>

            {/* Stats */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-center">
                {statBadges.map((s) => (
                  <div key={s.label}>
                    <div className="text-3xl font-bold text-green-700 mb-1">{s.value}</div>
                    <div className="text-gray-500 text-sm">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* About Section */}
          <section className="mt-6 bg-white rounded-2xl p-6 md:p-10">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{about.heading}</h3>
            <div className="text-gray-600 space-y-4">
              <p>{about.body1}</p>
              <p>{about.body2}</p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
