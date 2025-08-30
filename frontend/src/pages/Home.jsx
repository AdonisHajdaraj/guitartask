import React from "react";
import { Link } from "react-router-dom";
import { gql, useQuery } from "@apollo/client";
import { useTranslation } from "react-i18next";
import "../styles/app.css";
import v from "../assets/v.png";
import "../i18n"; // import i18n

const GET_BRANDS = gql`
  query {
    findAllBrands {
      id
      name
      image
      origin
    }
  }
`;

function App() {
  const { loading, error, data } = useQuery(GET_BRANDS);
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => i18n.changeLanguage(lang);

  return (
    <div className="app">
{/* HERO SECTION */}
<section className="hero">
  <div className="hero-text">
    <h2>
      {t("heroTitle", { item: "Guitars" })}
    </h2>
    <p>{t("heroSubtitle")}</p>
  </div>
  <div className="hero-image">
    <img
      src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80"
      alt="Hero Guitar"
      className="hero-circle"
    />
  </div>
</section>



      {/* BRANDS */}
      <section className="brands">
        <h2>{t("brandsTitle")}</h2>
        {loading && <p style={{ textAlign: "center" }}>Loading brands...</p>}
        {error && (
          <p style={{ textAlign: "center", color: "red" }}>
            Error loading brands: {error.message}
          </p>
        )}
        {!loading && !error && (
          <div className="brand-logos">
            {data.findAllBrands.map((brand) => (
              <Link key={brand.id} to={`/brand/${brand.id}`}>
                <img src={brand.image} alt={brand.name} style={{ width: "120px", height: "auto" }} />
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>{t("featuresTitle")}</h2>
        <div className="features-container">
          <div className="feature">
            <div className="icon">🎸</div>
            <h3>{t("feature1Title")}</h3>
            <p>{t("feature1Text")}</p>
          </div>
          <div className="feature">
            <div className="icon">🚚</div>
            <h3>{t("feature2Title")}</h3>
            <p>{t("feature2Text")}</p>
          </div>
          <div className="feature">
            <div className="icon">💳</div>
            <h3>{t("feature3Title")}</h3>
            <p>{t("feature3Text")}</p>
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="showcase">
        <div className="text">
          <h2>{t("showcaseTitle")}</h2>
        </div>
        <div className="phones">
          <img src={v} alt="app showcase" />
        </div>
      </section>

{/* FOOTER */}
<footer className="footer">
  <div className="footer-content">
    <h3>VibeStrings</h3>
    <p>📧 Enquiry@VibeStrings.com</p>
    <p>📍 San Francisco</p>

    {/* LANGUAGE SWITCHER */}
    <div className="language-switcher">
      <span>Select Language:</span>
      <button 
        className={i18n.language === "en" ? "active" : ""} 
        onClick={() => changeLanguage("en")}
      >
        EN
      </button>
      <button 
        className={i18n.language === "mk" ? "active" : ""} 
        onClick={() => changeLanguage("mk")}
      >
        MK
      </button>
      <button 
        className={i18n.language === "al" ? "active" : ""} 
        onClick={() => changeLanguage("al")}
      >
        AL
      </button>
    </div>

    <div className="footer-links">
      <div>
        <h4>{t("footerPages")}</h4>
        <p>{t("store")}</p>
        <p>{t("collections")}</p>
        <p>{t("support")}</p>
      </div>
      <div>
        <h4>{t("footerProduct")}</h4>
        <p>{t("terms")}</p>
        <p>{t("privacy")}</p>
        <p>{t("copyright")}</p>
      </div>
      <div>
        <h4>{t("footerFollow")}</h4>
        <p>Facebook</p>
        <p>Twitter</p>
        <p>Instagram</p>
      </div>
    </div>
  </div>

  <p className="copy">© 2022 Copyright | VibeStrings</p>
</footer>



    </div>
  );
}

export default App;
