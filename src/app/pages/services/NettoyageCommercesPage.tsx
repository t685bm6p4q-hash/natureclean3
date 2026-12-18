import { SEO_Guardian } from '@/app/components/SEO_Guardian';
import { Button } from '@/app/components/ui/button';
import {
  Store,
  ArrowRight,
  Clock,
  Sparkles,
  Square,
  PhoneCall,
  ClipboardList,
  CalendarCheck,
  UserCheck,
} from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { BulletList } from '@/app/components/BulletList';
import { ServiceFeatureCard, ServiceShowcaseCard } from '@/app/components/ServiceFeatureCard';
import { IMAGES } from '@/app/utils/images';
import { ServicePageHero } from '@/app/components/ServicePageHero';
import { ScrollReveal } from '@/app/components/ScrollReveal';
import { ConversionBreak } from '@/app/components/ConversionBreak';
import { FAQSection } from '@/app/components/FAQSection';
import type { FAQItem } from '@/app/components/FAQSection';
import { GoogleReviews } from '@/app/components/GoogleReviews';
import { ServiceSeoContentSection } from '@/app/components/ServiceSeoContentSection';
import { ZONE_LABEL } from '@/app/utils/constants';
import { NATURE_CLEAN_PROVIDER } from '@/app/utils/cleaning-service-jsonld';

const CONTRACT_STEPS = [
  { icon: PhoneCall, title: '1. Demande', text: 'Appel, formulaire ou e-mail. Prise en charge sous 4 h ouvrées (lun–ven 9 h–18 h).' },
  { icon: ClipboardList, title: '2. Visite', text: 'Surface de vente, vitrines, sanitaires, horaires d’ouverture et accès livraison.' },
  { icon: CalendarCheck, title: '3. Devis', text: 'Zones, fréquences, créneaux avant ou après ouverture. Devis détaillé après étude.' },
  { icon: UserCheck, title: '4. Suivi', text: 'Référent magasin. Fiche de passage sur demande. Retour sur anomalie : reprise selon contrat.' },
] as const;

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Pouvez-vous nettoyer avant l\'ouverture du commerce ?',
    answer:
      'Oui. C\'est le créneau le plus demandé à Marseille : avant l\'ouverture ou après la fermeture, dans une plage 6 h–22 h. Sols, vitrines, sanitaires : vos équipes retrouvent le magasin propre. Le standard, lui, répond du lundi au vendredi, 9 h–18 h.',
  },
  {
    question: 'Le nettoyage des vitrines est-il inclus dans le contrat ?',
    answer:
      'Oui, si on le met dans le cahier des charges — en récurrent ou en prestation à part. En centre-ville, calcaire et projections de rue marquent vite les vitrages : on lave à l\'eau déminéralisée. Hauteur, voirie et façades : voir le nettoyage de vitres à Marseille. La fréquence se décide à la visite.',
  },
  {
    question: 'Nettoyez-vous aussi les restaurants et espaces alimentaires ?',
    answer:
      'On entretient la salle, les sanitaires, les vitrines et la terrasse. On ne promet pas le dégraissage de hottes ni le nettoyage technique d\'une cuisine professionnelle : ce n\'est pas le même métier.',
  },
  {
    question: 'Quel est le tarif pour l\'entretien d\'un commerce de 100 m² ?',
    answer:
      'Le prix dépend de la fréquence, de la surface et des surfaces à traiter (sols, vitrines, sanitaires, réserve). Pas de grille affichée : devis détaillé après étude.',
  },
  {
    question: 'Intervenez-vous aussi pour les rideaux métalliques et façades ?',
    answer:
      'Oui, lavage des rideaux et des façades accessibles, en prestation ponctuelle ou dans le contrat. Un tag relève plutôt de la fiche graffitis.',
  },
  {
    question: 'Et après un saccage ou une dégradation ?',
    answer:
      'Oui, c\'est un autre rythme : débarras, nettoyage intensif, réouverture. Le détail est sur la page dédiée, pas ici — cette fiche reste l\'entretien régulier.',
  },
];

export function NettoyageCommercesPage() {
  return (
    <>
      <SEO_Guardian currentSection="nettoyage-commerces" faqItems={FAQ_ITEMS} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Nettoyage de commerces à Marseille',
            description:
              'Entretien régulier de commerces à Marseille : avant ouverture, vitrines, sols, sanitaires. Prise en charge sous 4 h ouvrées, devis détaillé après étude.',
            provider: NATURE_CLEAN_PROVIDER,
            areaServed: { '@type': 'City', name: 'Marseille' },
            serviceType: 'Entretien de commerces et magasins',
            url: 'https://natureclean.fr/services/nettoyage-commerces',
          }),
        }}
      />

      <ServicePageHero
        title="Nettoyage de commerces à Marseille"
        subtitle="Entretien régulier, avant ouverture, sans fermer la boutique"
        badge="Contrats récurrents"
        badgeIcon={<Store className="w-4 h-4" />}
        imageSrc={IMAGES.jdSportMarseilleFloor}
        imageAlt="Sols d'un magasin de sport à Marseille, lavés avant l'ouverture"
        breadcrumbs={[
          { label: 'Accueil', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'Nettoyage de commerces' },
        ]}
        devisLink="/devis?service=commerces"
      />

      <section className="relative py-16 bg-white overflow-hidden">
        <ImageWithFallback
          src={IMAGES.boutiqueVide}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.04] hidden md:block"
          loading="lazy"
          decoding="async"
          width={800}
          height={450}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto space-y-6 text-gray-700 leading-relaxed">
            <p className="text-lg">
              Un sol propre, des rayons tenus et une vitrine sans traces : c&apos;est ce que voit un
              client avant de pousser la porte. Nature Clean entretient des commerces à Marseille, base au 8e.
            </p>
            <p className="text-lg font-semibold text-gray-900">
              Boutiques, cafés, galeries : l&apos;entretien suit le type de commerce, pas un
              protocole unique.
            </p>
            <p>
              On intervient avant l&apos;ouverture ou après la fermeture — Vieux-Port, Canebière, La
              Valentine (11e), Plan-de-Campagne, Aubagne. Produits et matériel professionnels fournis. Zone : Marseille et les Bouches-du-Rhône.
            </p>
            <p className="font-semibold text-green-700 text-center py-2">
              Prise en charge sous 4 h ouvrées, devis détaillé après étude — horaires décalés 6 h–22 h
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 text-center">
                Ce qu&apos;on fait dans un commerce
              </h2>
              <p className="text-gray-500 text-center mb-10 max-w-2xl mx-auto">
                Surface de vente, vitrines, sanitaires. Sans chiffres inventés.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {(
                [
                  {
                    icon: Store,
                    title: 'Surface de vente',
                    image: IMAGES.vitrineBoutiqueLuxe,
                    desc: 'Sols, rayonnages, comptoirs. Un client qui hésite devant une vitrine grasse ne revient pas. La façade, c\'est la première prise de parole.',
                  },
                  {
                    icon: Clock,
                    title: 'Avant ouverture',
                    image: IMAGES.boutiqueVide,
                    desc: 'Passage calé sur vos horaires : le sol est praticable quand les équipes arrivent. Pas besoin de fermer pour un entretien courant.',
                  },
                  {
                    icon: Square,
                    title: 'Vitrines',
                    image: IMAGES.lavageVitrine,
                    desc: 'Eau déminéralisée contre le calcaire marseillais. En rue passante, la fréquence se décide à la visite, pas sur une grille nationale.',
                  },
                ] as const
              ).map((card, i) => (
                <ScrollReveal key={card.title} delay={i * 0.08}>
                  <ServiceFeatureCard
                    title={card.title}
                    image={card.image}
                    icon={card.icon}
                    description={card.desc}
                    imageHeightClass="h-32"
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal>
            <h2 className="text-3xl font-black text-gray-900 mb-4 text-center">Comment on démarre</h2>
            <p className="text-gray-500 text-center mb-10 max-w-2xl mx-auto">
              Même logique que pour les bureaux : visite, cahier des charges, planning — sans promesse de délai fixe au devis.
            </p>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTRACT_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <ScrollReveal key={step.title} delay={i * 0.06}>
                  <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 h-full">
                    <Icon className="w-8 h-8 text-green-600 mb-3" aria-hidden="true" />
                    <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.text}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <ConversionBreak
        image={IMAGES.whatsappCommerce}
        imageAlt="Intérieur d'un commerce marseillais après un passage d'entretien"
        title="Un contrat calé sur vos horaires d'ouverture"
        subtitle="Avant 8 h ou après la fermeture. Produits fournis, interlocuteur dédié."
        devisLink="/devis?service=commerces"
        objectPosition="object-center"
      />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 text-center">
                Boutiques, cafés, galeries
              </h2>
              <p className="text-center text-gray-500 mb-4 max-w-2xl mx-auto text-lg leading-relaxed">
                L&apos;entretien suit le type de commerce, pas un protocole unique. Vitrines grand
                format, sol carrelé, salle de café ou galerie : le cahier des charges se fixe à la
                visite.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <ScrollReveal delay={0.08}>
                <ServiceShowcaseCard
                  src={IMAGES.vitrinesBoutiqueCentreCommercialMarseille}
                  alt="Vitrine et entrée d'une boutique de sport en centre commercial, vitres propres et cadre noir nettoyé"
                  title="Boutiques & magasins"
                  bullets={['Vitrines, entrée, sols', 'Retail, sport, jeux vidéo, prêt-à-porter']}
                />
              </ScrollReveal>
              <ScrollReveal delay={0.16}>
                <ServiceShowcaseCard
                  src={IMAGES.nettoyageVitresPro}
                  alt="Salle et vitrage d'un café, côté rue"
                  title="Cafés & salles"
                  bullets={['Salle, sanitaires, terrasse', 'Pas les hottes de cuisine pro']}
                />
              </ScrollReveal>
              <ScrollReveal delay={0.24}>
                <ServiceShowcaseCard
                  src={IMAGES.galerieArtMarseille}
                  alt="Galerie d'art avec sol propre après entretien"
                  title="Galeries & espaces culturels"
                  bullets={['Sols, vitrines, salles d\'exposition', 'Produits adaptés aux œuvres']}
                />
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.12}>
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                Exemples d&apos;interventions commerces
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                <article className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                  <ImageWithFallback
                    src={IMAGES.vitrinesBoutiqueCentreCommercialMarseille}
                    alt="Vitrine et entrée d'une boutique de sport en centre commercial, vitres propres et cadre noir nettoyé"
                    className="w-full h-52 object-cover object-center"
                    loading="lazy"
                    width={800}
                    height={400}
                  />
                  <div className="p-5">
                    <p className="font-bold text-gray-900 mb-2">
                      Vitrines en centre commercial, Marseille
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Lavage vitrine grand format, dégraissage du cadre, enseigne si prévu — créneau
                      avant ouverture ou en soirée.
                    </p>
                  </div>
                </article>
                <article className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                  <ImageWithFallback
                    src={IMAGES.vitrineLaValentineCelio}
                    alt="Nettoyage de vitrine boutique Celio, centre commercial La Valentine, Marseille"
                    className="w-full h-52 object-cover object-center"
                    loading="lazy"
                    width={800}
                    height={400}
                  />
                  <div className="p-5">
                    <p className="font-bold text-gray-900 mb-2">
                      La Valentine — vitrine commerce (11e)
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Centre commercial La Valentine : lavage vitrine prêt-à-porter (ex. Celio), sans
                      gêner la clientèle — détail sur la{' '}
                      <Link
                        to="/services/nettoyage-vitre"
                        className="text-green-800 font-semibold underline underline-offset-2"
                      >
                        fiche vitres
                      </Link>
                      .
                    </p>
                  </div>
                </article>
                <article className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm md:col-span-2 lg:col-span-1">
                  <ImageWithFallback
                    src={IMAGES.entretienEntreeBoutiqueCentreCommercialMarseille}
                    alt="Entrée d'une boutique de jeux vidéo avec sol en carrelage brillant après entretien"
                    className="w-full h-52 object-cover object-center"
                    loading="lazy"
                    width={800}
                    height={400}
                  />
                  <div className="p-5">
                    <p className="font-bold text-gray-900 mb-2">
                      Entrée et sols — boutique en centre commercial
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Baies vitrées de l&apos;entrée, lavage du carrelage, panneaux de façade selon
                      cahier des charges.
                    </p>
                  </div>
                </article>
              </div>
              <p className="text-center mt-8">
                <Link
                  to="/realisations"
                  className="text-green-800 font-semibold underline underline-offset-2 hover:text-green-900"
                >
                  Voir toutes nos réalisations commerces
                </Link>
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="relative py-16 bg-white overflow-hidden">
        <ImageWithFallback
          src={IMAGES.lavageVitrine}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.04] hidden md:block"
          loading="lazy"
          decoding="async"
          width={800}
          height={450}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8">
                Un ménage calé sur l&apos;ouverture, pas sur nos habitudes
              </h2>
            </ScrollReveal>

            <div className="space-y-6 text-gray-700 leading-relaxed text-left">
              <p>
                Petite boutique ou grand plateau : on écrit le cahier des charges après la visite.
                Horaires, accès rideau, local poubelles, vitrines — rien n&apos;est improvisé le premier
                lundi.
              </p>

              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Horaires décalés</h3>
                <p className="mb-4">
                  Avant l&apos;ouverture, après la fermeture, parfois la nuit. Vieux-Port, Canebière,
                  La Valentine, Plan-de-Campagne : chaque site a son créneau.
                </p>
                <p className="font-semibold text-green-700">
                  On est là quand le rideau est baissé.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-x-6 gap-y-0">
                <BulletList
                  lines={[
                    'Entretien courant avant ouverture',
                    'Ménage des espaces administratifs',
                    'Lavage des vitrines et façades accessibles',
                  ]}
                />
                <BulletList
                  lines={[
                    'Hygiène des sols et sanitaires',
                    'Plan de propreté après visite',
                    'Produits professionnels adaptés à chaque chantier',
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-green-50 border-y border-green-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-green-700 flex-shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">
                Magasin dégradé, besoin de réouvrir ?
              </h2>
              <p className="text-gray-700 leading-relaxed">
                L&apos;entretien régulier, c&apos;est cette page. La remise en état après saccage ou
                dégradation — débarras, sols, désinfection — a sa propre fiche, avec le cas d&apos;octobre
                2026.{' '}
                <Link
                  to="/services/remise-etat-urgence-commerce"
                  className="text-green-800 font-semibold underline underline-offset-2 hover:text-green-900"
                >
                  Remise en état d&apos;urgence après dégradation à Marseille
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServiceSeoContentSection
        title="Nettoyage de commerce et boutique à Marseille"
        lead="Vitrine, sols, sanitaires : votre surface de vente doit être prête quand le rideau s’ouvre."
      >
        <p>
          Le <strong>nettoyage de commerces à Marseille</strong> concerne boutiques, cafés, galeries et points de
          vente qui veulent un passage régulier <strong>avant l&apos;ouverture</strong> ou{' '}
          <strong>après la fermeture</strong>. Vieux-Port, centre, centres commerciaux, zones commerciales du 13 :
          le calcaire, la poussière de rue et les flux de clients imposent un rythme local, pas un forfait national.
          Nature Clean intervient depuis Marseille 8<sup>e</sup> sur {ZONE_LABEL}.
        </p>
        <h3 className="text-xl font-bold text-gray-900 pt-2">Ce que couvre l’entretien courant</h3>
        <p>
          Sols et zones de circulation, sanitaires clients et équipes, comptoirs et vitrines intérieures. Le lavage
          de vitrine en facade ou grande hauteur est détaillé sur la page{' '}
          <Link to="/services/nettoyage-vitre" className="text-green-800 font-semibold underline">
            nettoyage de vitres
          </Link>
          . Nous n&apos;annonçons pas le dégraissage technique de hottes en cuisine professionnelle : ce n&apos;est
          pas le même métier.
        </p>
        <h3 className="text-xl font-bold text-gray-900 pt-2">Contrat et interlocuteur magasin</h3>
        <p>
          Visite, cahier des charges, planning sur la plage 6 h–22 h selon contrat. Fiche de passage sur demande, référent
          pour les retours terrain. Prise en charge sous 4 h ouvrées, devis détaillé après étude. Pas de grille tarifaire
          affichée : le prix dépend de la surface, de la fréquence et des vitrines incluses.
        </p>
      </ServiceSeoContentSection>

      <GoogleReviews />

      <FAQSection
        items={FAQ_ITEMS}
        title="Questions fréquentes — Nettoyage de commerces"
        subtitle="Horaires, vitrines, tarif et ce qu'on ne fait pas"
      />

      <section className="py-16 md:py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Votre commerce mérite un entretien régulier
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Marseille et Bouches-du-Rhône — prise en charge sous 4 h ouvrées, devis détaillé après étude
            </p>
            <Button asChild size="lg" className="bg-green-500 hover:bg-green-400 text-white font-black shadow-lg shadow-green-500/20">
              <Link to="/devis?service=commerces">
                Demander un devis gratuit
                <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Consultez également :</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="outline" className="border-green-600 text-green-700 hover:bg-green-50 font-bold">
              <Link to="/services/remise-etat-urgence-commerce">Urgence après dégradation</Link>
            </Button>
            <Button asChild variant="outline" className="border-green-600 text-green-700 hover:bg-green-50 font-bold">
              <Link to="/services/nettoyage-vitre">Nettoyage de vitres à Marseille</Link>
            </Button>
            <Button asChild variant="outline" className="border-green-600 text-green-700 hover:bg-green-50 font-bold">
              <Link to="/services/entretien-bureaux">Entretien de bureaux</Link>
            </Button>
            <Button asChild variant="outline" className="border-green-600 text-green-700 hover:bg-green-50 font-bold">
              <Link to="/services/nettoyage-graffitis">Nettoyage de graffitis</Link>
            </Button>
            <Button asChild variant="outline" className="border-green-600 text-green-700 hover:bg-green-50 font-bold">
              <Link to="/realisations">Réalisations</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
