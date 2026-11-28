import { PHONE_DISPLAY, PHONE_HREF, ARIA_PHONE } from '@/app/utils/constants';
import { Button } from '@/app/components/ui/button';
import { Link } from 'react-router';
import { Phone, ArrowLeft, Clock, CheckCircle2, Store } from 'lucide-react';
import { useArticleJsonLd } from '@/app/hooks/useArticleJsonLd';
import { SEO_Guardian } from '@/app/components/SEO_Guardian';
import { IMAGES, getOptimizedCldUrl, cldSrcSet } from '@/app/utils/images';

const INTERVENTION_ITEMS = [
  {
    title: 'Soin des textiles et tapis délicats',
    desc: 'Aspiration haute précision des tapis d\'accueil et assises en tissu clair afin d\'éliminer poussières fines et peluches sans abîmer les fibres.',
  },
  {
    title: 'Entretien des sols contemporains',
    desc: 'Nettoyage adapté aux sols en béton ciré, résine ou pierre pour préserver leur éclat uniforme sans laisser de traces ni de résidus glissants.',
  },
  {
    title: 'Mise en valeur des surfaces et miroirs',
    desc: 'Dépoussiérage minutieux du mobilier d\'exposition, des tables de présentation, des portants et nettoyage sans trace des miroirs et vitrines.',
  },
  {
    title: 'Discrétion et respect des collections',
    desc: 'Interventions planifiées selon vos horaires d\'ouverture ou vos événements privés, avec un matériel professionnel silencieux et efficace.',
  },
  {
    title: 'Produits professionnels maîtrisés',
    desc: 'Solutions respectueuses des matériaux sensibles et de la qualité de l\'air intérieur pour le confort de vos équipes et de vos visiteurs.',
  },
] as const;

export function NettoyageShowroomBoutiqueMarseille() {
  const heroImageUrl = getOptimizedCldUrl(IMAGES.nettoyageShowroomMarseille, 1200);

  useArticleJsonLd({
    headline:
      "Nettoyage de showroom et boutique haut de gamme à Marseille : l'exigence du détail au service de votre image",
    description:
      'Entretien professionnel de showrooms, boutiques de mode et espaces commerciaux à Marseille. Sols, tapis, vitrines et mobilier haut de gamme. Prise en charge sous 4 h ouvrées.',
    image: heroImageUrl,
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    slug: 'nettoyage-showroom-boutique-marseille',
    keywords:
      'nettoyage showroom marseille, entretien boutique luxe marseille, nettoyage prêt-à-porter, vitrine boutique mode, nettoyage espace commercial haut de gamme',
    articleSection: 'Commerces',
    wordCount: 480,
  });

  return (
    <>
      <SEO_Guardian
        title="Nettoyage de showroom et boutique à Marseille | Nature Clean"
        description="Entretien professionnel de showrooms, boutiques de mode et espaces commerciaux à Marseille. Sols, tapis, vitrines et mobilier haut de gamme. Prise en charge sous 4 h ouvrées, devis détaillé après étude."
        keywords="nettoyage showroom marseille, entretien boutique luxe, nettoyage vitrine mode marseille, show room prêt-à-porter"
        currentSection="blog"
      />

      <article className="bg-white">
        <div>
          <div className="h-56 md:h-72 overflow-hidden">
            <img
              src={heroImageUrl}
              srcSet={cldSrcSet(IMAGES.nettoyageShowroomMarseille, [600, 900, 1200])}
              sizes="100vw"
              alt="Entretien d'une vitrine et boutique haut de gamme à Marseille"
              width="1200"
              height="500"
              // @ts-ignore — fetchpriority: attribut HTML valide, non typé en minuscules dans React 18
              fetchpriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-gray-900 text-white p-6 md:p-10">
            <div className="container mx-auto">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-white hover:text-green-300 mb-4 transition-colors text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour au blog
              </Link>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 bg-green-700/90 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  <Store className="w-3 h-3" />
                  Commerces
                </span>
                <span className="flex items-center gap-1.5 text-green-300 text-sm">
                  <Clock className="w-4 h-4" />5 min de lecture • 28 novembre 2026
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white max-w-4xl leading-tight">
                Nettoyage de showroom et boutique haut de gamme à Marseille : l&apos;exigence du détail au service de
                votre image
              </h1>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <section className="mb-12">
              <p className="text-xl text-gray-700 leading-relaxed mb-5">
                Dans l&apos;univers du prêt-à-porter, de la décoration ou du luxe, votre showroom est la première vitrine
                de votre savoir-faire. Sols minéraux lumineux, tapis texturés, mobilier clair, portants de collections
                et grands miroirs : chaque surface contribue à l&apos;expérience client et demande un entretien
                irréprochable, réalisé avec discrétion et maîtrise technique.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Chez Nature Clean, nous accompagnons les boutiques, showrooms et espaces commerciaux à Marseille pour
                garantir un environnement accueillant, sain et parfaitement net avant l&apos;ouverture ou entre deux
                rendez-vous clients. Retrouvez aussi notre page dédiée à l&apos;
                <Link to="/services/nettoyage-commerces" className="text-green-700 font-semibold underline">
                  entretien des commerces
                </Link>
                .
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                Une intervention pensée pour les espaces de vente exigeants
              </h2>
              <div className="space-y-4">
                {INTERVENTION_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 bg-gray-50 border border-gray-200 rounded-xl p-5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-12">
              <div className="rounded-2xl overflow-hidden shadow-lg mb-8">
                <img
                  src={getOptimizedCldUrl(IMAGES.vitrineBoutiqueLuxe, 900)}
                  srcSet={cldSrcSet(IMAGES.vitrineBoutiqueLuxe, [400, 700, 900])}
                  sizes="(max-width: 768px) 100vw, 896px"
                  alt="Entretien vitrine et espace boutique haut de gamme à Marseille"
                  width="900"
                  height="500"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-72 md:h-96 object-cover"
                />
                <div className="bg-gray-900 text-white px-6 py-3 text-sm text-center">
                  Showroom et boutique — entretien professionnel à Marseille · Nature Clean
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                Des créneaux flexibles à Marseille, adaptés à votre rythme commercial
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Que vous ayez besoin d&apos;un entretien régulier (quotidien ou hebdomadaire), d&apos;une remise en état
                avant un lancement de collection, ou d&apos;un passage ponctuel avant un événement presse ou client, nos
                équipes interviennent sur l&apos;ensemble des arrondissements de Marseille.
              </p>
            </section>

            <section className="mb-12">
              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl p-8 text-center shadow-lg">
                <h3 className="text-2xl font-bold mb-3">
                  Confiez l&apos;entretien de votre showroom à un partenaire B2B réactif
                </h3>
                <p className="text-lg mb-6 opacity-90">
                  Demandez votre devis gratuit et personnalisé — prise en charge sous 4 h ouvrées (lun–ven, 9 h–18 h),
                  devis détaillé après étude.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="bg-white text-green-700 hover:bg-gray-100 font-bold">
                    <Link to="/devis">Demander un devis gratuit</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="!bg-transparent border-2 border-white !text-white hover:!bg-white/10 [&>*]:!text-white"
                  >
                    <a href={PHONE_HREF} className="flex items-center gap-2" aria-label={ARIA_PHONE}>
                      <Phone className="w-5 h-5" />
                      {PHONE_DISPLAY}
                    </a>
                  </Button>
                </div>
              </div>
            </section>

            <section className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Articles connexes</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Link
                  to="/realisations/cas/showroom-boutique-marseille"
                  className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 hover:shadow-lg transition-shadow md:col-span-2"
                >
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    Fiche réalisation — showroom Marseille →
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Retour terrain : intervention, fréquence et photos sur nos réalisations.
                  </p>
                </Link>
                <Link
                  to="/blog/nettoyage-galerie-art-marseille"
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-lg font-semibold text-green-700 mb-2">
                    Galerie d&apos;art à Marseille →
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Protocole d&apos;entretien pour espaces d&apos;exposition et lieux culturels exigeants.
                  </p>
                </Link>
                <Link
                  to="/blog/devis-nettoyage-marseille-guide"
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-lg font-semibold text-green-700 mb-2">
                    Guide devis nettoyage Marseille →
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Ce qu&apos;il faut préparer pour un devis commerces et showrooms.
                  </p>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}