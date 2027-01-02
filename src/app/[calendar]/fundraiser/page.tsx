import styles from './styles.module.css'

export default function About() {
  return <>
    <div className={styles.main}>
      <h3>
        Fundraiser
      </h3>
      <p>
        After the generous support from New Amsterdam Jazz, for the last couple of years (thank you!! ❤️), I am as of 2027 officially out of funding.
        With a tiny fundraiser, I hope to raise a little bit of cash to cover some basic expenses of the project. For the idea, here's an overview:
      </p>
      <ul>
        <li>
          Domain name (€71 per year)
        </li>
        <li>
          App Store (€94 per year)
        </li>
        <li>
          Python server (€72 per year)
        </li>
        <li>
          Some AI credit (~€100 per year)
        </li>
      </ul>
      <p>
        Ideally, I'd find 30 jazz fans, venues or musicians that are willing to donate a Euro or two per month (ignoring the fact that PayPal is very expensive for small (recurring) amounts).
        Donations can be made here:
      </p>
      <ul>
        <li>
          <a href='https://tikkie.me/pay/foa25jr97h88ve742kq7'>
            Tikkie
          </a>
        </li>
        <li>
          <a href="https://payment-links.mollie.com/payment/xDcHdzpFgbNoUbuWPECkL">
            Ideal/credit card (via Mollie)
          </a>
        </li>
        <li>
          <a href="https://www.paypal.com/donate/?hosted_button_id=8P6E4X7EU3MCC">
            Paypal/credit card
          </a> (also recurring donations)
        </li>
        <li>
          bc1q757v33j8xvm4cmd4hgxh22xe2khsw2m90q52lu
        </li>
      </ul>
      <p>
        For alternatives, please reach out to tieslaarakker@gmail.com.
      </p>
    </div >
  </>
}
