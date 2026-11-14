import { Helmet } from "react-helmet-async";

const sections = [
  {
    title: "1. Données collectées",
    body: [
      "Nous collectons uniquement les données que vous nous transmettez volontairement via nos formulaires : nom, adresse email, numéro de téléphone et contenu de votre message (formulaire de contact) ou votre adresse email (newsletter).",
      "Nous ne collectons aucune donnée sensible au sens de la loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel.",
    ],
  },
  {
    title: "2. Finalité du traitement",
    body: [
      "Vos données sont utilisées exclusivement pour : répondre à vos demandes de devis et de contact, gérer l'envoi de notre newsletter si vous vous y abonnez, et améliorer la qualité de nos services.",
      "Elles ne sont ni vendues, ni louées, ni communiquées à des tiers à des fins commerciales.",
    ],
  },
  {
    title: "3. Base légale",
    body: [
      "Le traitement de vos données repose sur votre consentement explicite, donné au moment de la soumission du formulaire, ainsi que sur l'exécution des mesures précontractuelles nécessaires à l'établissement d'un devis.",
    ],
  },
  {
    title: "4. Durée de conservation",
    body: [
      "Les données de contact sont conservées le temps nécessaire au traitement de votre demande, puis pour une durée maximale de 3 ans après le dernier échange. Les abonnés à la newsletter restent inscrits jusqu'à leur désinscription.",
    ],
  },
  {
    title: "5. Cookies et outils tiers",
    body: [
      "Notre site peut utiliser des cookies techniques nécessaires à son fonctionnement ainsi que des outils de mesure d'audience. Vous pouvez configurer votre navigateur pour les refuser.",
      "Le site est hébergé sur Firebase (Google) et nous utilisons Firebase pour l'envoi des messages de contact et de la newsletter. Google agit en tant que sous-traitant du traitement.",
    ],
  },
  {
    title: "6. Vos droits",
    body: [
      "Conformément à la loi 09-08, vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression de vos données personnelles. Vous pouvez également retirer votre consentement à tout moment.",
      "Pour exercer ces droits, contactez-nous à contact@volt-construction.com ou au +212 643-976917.",
    ],
  },
  {
    title: "7. Sécurité",
    body: [
      "Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, altération ou destruction.",
    ],
  },
  {
    title: "8. Contact",
    body: [
      "Volt Construction — LOT IGUIDER N°48, AVENUE ALLAL EL FASSI, 40055 Marrakech, Maroc.",
      "Email : contact@volt-construction.com — Téléphone : +212 643-976917",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Politique de confidentialité - Volt Construction</title>
        <meta name="description" content="Politique de confidentialité de Volt Construction : données collectées, finalité, durée de conservation et droits des utilisateurs." />
        <link rel="canonical" href="https://volt-construction-app.firebaseapp.com/privacy-policy" />
      </Helmet>
      <section className="cover-background page-title-big-typography ipad-top-space-margin">
        <div className="container">
          <div className="row align-items-center align-items-lg-end justify-content-center extra-very-small-screen g-0">
            <div className="col-xxl-5 col-xl-6 col-lg-7 position-relative page-title-extra-small md-mb-30px md-mt-auto scroll-animate" data-animate-type="fadeInDown">
              <h1 className="text-base-color">Politique de confidentialité</h1>
              <h2 className="alt-font text-dark-gray fw-500 mb-0 ls-minus-1px">Vos données, <span className="fw-700 text-highlight d-inline-block">notre responsabilité<span className="bg-base-color h-10px bottom-3px opacity-3 separator-animation"></span></span></h2>
            </div>
            <div className="col-lg-5 offset-xxl-2 offset-xl-1 border-start border-2 border-color-base-color ps-40px sm-ps-25px md-mb-auto">
              <span className="d-block w-85 lg-w-100 scroll-animate" data-animate-type="fadeIn">Dernière mise à jour : 14 novembre 2026. Cette politique explique comment nous collectons et protégeons vos données personnelles.</span>
            </div>
          </div>
        </div>
      </section>
      <section className="pt-0 pb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="bg-white box-shadow-double-large p-12 lg-p-9 border-radius-10px scroll-animate" data-animate-type="fadeInUp">
                {sections.map((section) => (
                  <div key={section.title} className="mb-40px sm-mb-30px">
                    <h3 className="alt-font fw-700 text-dark-gray mb-15px ls-minus-1px">{section.title}</h3>
                    {section.body.map((paragraph, index) => (
                      <p key={index} className="mb-15px">{paragraph}</p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="pt-0">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-9">
              <p className="fs-14 mb-0 text-medium-gray">Une question sur vos données ? Écrivez-nous à <a href="mailto:contact@volt-construction.com" className="text-dark-gray text-decoration-line-bottom">contact@volt-construction.com</a></p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
