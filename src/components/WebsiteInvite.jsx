import MailLink from "./MailLink.jsx";
import Reveal from "./Reveal.jsx";

// A quiet invitation to commission a site: cash, a card and an invoice instead
// of a price list. Kept light so it doesn't compete with the portfolio.
export default function WebsiteInvite() {
  return (
    <section className="site-invite" aria-labelledby="site-invite-title">
      <div className="wrap">
        <Reveal className="invite-copy">
          <h2 id="site-invite-title">Need a website like this?</h2>
          <p>
            I build personal sites like this one: fast, calm, and yours to keep. One scrolling page or a
            handful, live on your own domain.
          </p>
          <MailLink className="btn btn-orange" subject="I'd like a website like this">
            Email me about a site →
          </MailLink>
        </Reveal>

        <Reveal as="ul" className="invite-cards" delay={0.08}>
          <li className="invite-card">
            <div className="invite-prop prop-bill" aria-hidden="true">
              <span className="bill-corner bill-left">100</span>
              <span className="bill-corner bill-right">100</span>
              <span className="bill-amount">$</span>
              <span className="bill-serial">one hundred · fc 00100</span>
            </div>
            <span className="invite-caption">one agreed price</span>
          </li>

          <li className="invite-card">
            <div className="invite-prop prop-payment" aria-hidden="true">
              <span className="payment-top">
                <span className="payment-chip" />
                <span className="payment-logo">
                  <i />
                  <i />
                </span>
              </span>
              <span className="payment-number">•••• •••• •••• 4242</span>
              <span className="payment-foot">
                <span>onwe emmanuel</span>
                <span>12/29</span>
              </span>
            </div>
            <span className="invite-caption">card or transfer</span>
          </li>

          <li className="invite-card">
            <div className="invite-prop prop-invoice" aria-hidden="true">
              <span className="invoice-head">invoice</span>
              <span className="invoice-note">no. 0001</span>
              <span className="invoice-line">
                design <span>✓</span>
              </span>
              <span className="invoice-line">
                build <span>✓</span>
              </span>
              <span className="invoice-line">
                launch <span>✓</span>
              </span>
              <span className="invoice-total">total</span>
              <span className="invoice-stamp">paid</span>
            </div>
            <span className="invite-caption">one simple invoice</span>
          </li>
        </Reveal>
      </div>
    </section>
  );
}
