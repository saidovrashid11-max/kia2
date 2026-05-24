import "./App.css"
import { FaShieldAlt, FaCalendarAlt, FaMoneyBillWave } from "react-icons/fa"
import { AiOutlineGlobal } from "react-icons/ai";
import { IoLogoInstagram } from "react-icons/io"
import { RiTelegramFill } from "react-icons/ri";
import { FaYoutube } from "react-icons/fa";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { IoTimer } from "react-icons/io5";
import { RxCountdownTimer } from "react-icons/rx";
import { FaChargingStation } from "react-icons/fa6";
import { GiImpactPoint } from "react-icons/gi";
import { FaPhoneAlt } from "react-icons/fa";
import { FaIdCardAlt } from "react-icons/fa";



export default function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <div className="navbar container">
        <div className="logo" style={{ marginLeft: "100px" }}>
          KIA
        </div>

        <div className="menu">
          <span>Modellar</span>
          <span>Takliflar</span>
          <span>Test-drayv</span>
          <span>Yangiliklar</span>
          <span>Biz haqimizda</span>
        </div>
        <div className="icons" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <AiOutlineGlobal />
          <p>uz</p>
          <IoLogoInstagram />
          <RiTelegramFill />
          <FaYoutube />
        </div>

        <button className="login-btn" style={{ marginRight: "100px" }}>BOG'LANISH</button>
      </div>

      {/* HERO */}
      <div className="hero">
        <div className="overlay"></div>

        <div className="container hero-content">
          <h1 style={{ borderRadius: "10px" }}>0% USTAMA</h1>
          <h1 style={{ borderRadius: "10px" }}>BILAN TO'LOV</h1>

          <p>Mashinalarni muddatli to‘lovga xarid qiling.</p>

          <div className="hero-btns">
            <button className="white-btn" style={{ marginRight: "10px", borderRadius: "10px" }}>ARIZA QOLDIRISH</button>
            <button className="dark-btn" style={{ borderRadius: "10px" }}>MODELLARNI KO'RISH</button>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="container features">
        <div className="card">
          <FaShieldAlt />
          <h3>0% Ustama</h3>
          <p>Hech qanday foiz yo‘q</p>
        </div>

        <div className="card">
          <FaCalendarAlt />
          <h3>12-48 Oy</h3>
          <p>Qulay muddat</p>
        </div>

        <div className="card">
          <FaMoneyBillWave />
          <h3>30% Dan</h3>
          <p>Boshlang‘ich to‘lov</p>
        </div>
      </div>

      {/* INFO */}
      <div className="container info">
        <div>
          <h2>FAQAT PASPORT YOKI ID-KARTA</h2>
          <p>15 daqiqa ichida rasmiylashtirish</p> 
          <h1 style={{marginLeft:"900px", marginTop:"-50px"}}><FaIdCardAlt /></h1>
        </div>
      </div>

      <section className="cars">
        <div className="car-card">
          <div className="car-left">
            <h2>KIA EV9</h2>
            <p className="price">569 900 000 so‘mdan</p>
            <p className="month">0% ustama, 12-48 oy</p>

            <div className="car-info">
              <div><span><IoTimer /></span><p>5.3s</p></div>
              <div><span><FaChargingStation /></span><p>541 km</p></div>
              <div><span><RxCountdownTimer /></span><p>AWD</p></div>
            </div>

            <button className="btn-light">Ariza qoldirish</button>
          </div>

          <div className="car-img">
            <img src="https://nextcar.ua/images/companies/1/ford-explorer-ev/2024-kia-ev9-gt-line-exterior-front-three-quarter-view%20(1).jpg?1680081810566" alt="KIA EV9" />
          </div>
        </div>

        <div className="car-card">
          <div className="car-left">
            <h2>KIA K5</h2>
            <p className="price">179 900 000 so'mdan</p>
            <p className="month">4 600 000 dan oylik to'lov</p>

            <div className="car-info">
              <div><span><IoTimer /></span><p>9.3s</p></div>
              <div><span><BsFillFuelPumpFill /></span><p>2.5L MPI</p></div>
              <div><span><RxCountdownTimer /></span><p>FWD</p></div>
            </div>

            <button className="btn-light">Ariza qoldirish</button>
          </div>

          <div className="car-img">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZbSLtKO3gf7cjIFCD9cNOG4lwtFiV8c1qLQ&s" alt="KIA K5" />
          </div>
        </div>

        <div className="car-card">
          <div className="car-left">
            <h2>KIA SONET</h2>
            <p className="price">99 900 000 so'mdan</p>
            <p className="month">3 600 000 dan oylik to'lov</p>

            <div className="car-info">
              <div><span><IoTimer /></span><p>14.3s</p></div>
              <div><span><BsFillFuelPumpFill /></span><p>1.5L MPI</p></div>
              <div><span><RxCountdownTimer /></span><p>FWD</p></div>
            </div>

            <button className="btn-light">Ariza qoldirish</button>
          </div>

          <div className="car-img">
            <img src="https://wroom.ru/i/cars2/kia_sonet_1.jpg" alt="KIA Sonet" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq">
        <h2>KO'P SO'RALADIGAN SAVOLLAR</h2>

        <div className="faq-item">
          <h4>Bu chindan ham 0% ustama bilanmi?</h4>
          <p>Ha, Kia Uzbekistan maxsus aksiyasi doirasida belgilangan modellar uchun hech qanday yashirin
foizlar yo'q. Avtomobilning naqd narxi muddatga teng bo'lib chiqadi.</p>
        </div>

        <div className="faq-item">
          <h4>Shariat tamoyillariga mosmi?</h4>
          <p>Muddatli to'lov shartnomasi shariatning halol savdo mezonlariga javob beradi: penya (kechiktirilgan
to'lov uchun jarima) yo'q va shartnoma summasi o'zgarmasdir.</p>
        </div>

        <div className="faq-item">
          <h4>Sug'urta (KASKO) majburiymi?</h4>
          <p>Muddatli to'lov davri uchun KASKO sug'urtasi majburiy hisoblanadi. Sug'urta to'lovi shartnoma
summasiga kiritilishi mumkin.</p>
        </div>
      </section>
      <section className="contact">
        <div className="contact-left">
          <h2>Arizani qoldirish</h2>

          <p className="contact-desc">
            Mutaxassislarimiz siz bilan 10 daqiqa ichida bog'lanishadi
            va barcha savollaringizga javob berishadi.
          </p>

          <div className="contact-item">
            <span><FaPhoneAlt /></span>
            <p>+998 71 215-70-07</p>
          </div>

          <div className="contact-item">
            <span><GiImpactPoint /></span>
            <p>Toshkent sh., Sergeli tumani</p>
          </div>
        </div>

        <div className="contact-form">
          <label>TO'LIQ ISMINGIZ</label>
          <input placeholder="Masalan: Aziz Azizov" />

          <label>TELEFON RAQAMINGIZ</label>
          <input type="number" placeholder="+998 __ ___ __ __" />

          <label>QIZIQTIRGAN MODEL</label>
          <select>
            <option>Kia Sonet</option>
            <option>Kia K5</option>
            <option>KIA EV9</option>
          </select>

          <button>YUBORISH</button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-col">
            <h4>KIA</h4>
            <p>
              Harakat, bu bizni ilhomlantiradi. Kia Uzbekistan bilan yangi ufqlarni
              kashf eting.
            </p>
          </div>

          <div className="footer-col">
            <h4>Sotuvlar</h4>
            <p>Modellar</p>
            <p>Narxlar</p>
            <p>Dilerlik markazlari</p>
          </div>

          <div className="footer-col">
            <h4>Servis</h4>
            <p>Texnik xizmat</p>
            <p>Ehtiyot qismlar</p>
            <p>Kafolat</p>
          </div>

          <div className="footer-col">
            <h4>Kompaniya</h4>
            <p>Biz haqimizda</p>
            <p>Instagram</p>
            <p>Telegram</p>
            <p>YouTube</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 KIA Uzbekistan. Barcha huquqlar himoyalangan.</p>
          <div>
            <span>Maxfiylik siyosati</span>
            <span>Ommaviy oferta</span>
          </div>
        </div>
      </footer>


    </div>


  )



}