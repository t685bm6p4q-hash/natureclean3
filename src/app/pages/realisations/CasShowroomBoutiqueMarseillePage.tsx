import { Link } from 'react-router';
import { BulletList } from '@/app/components/BulletList';
import { SEO_Guardian } from '@/app/components/SEO_Guardian';
import { ServicePageHero } from '@/app/components/ServicePageHero';
import { ScrollReveal } from '@/app/components/ScrollReveal';
import { Button } from '@/app/components/ui/button';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { IMAGES } from '@/app/utils/images';
import { PHONE_DISPLAY, PHONE_HREF, ARIA_PHONE } from '@/app/utils/constants';
import { ArrowRight, Phone, BookOpen } from 'lucide-react';

export function CasShowroomBoutiqueMarseillePage() {
  return (
    <>
      <SEO_Guardian
        currentSection="realisations"
        title="Nettoyage showroom et boutique haut de gamme Marseille | Cas client"
        description="Cas client à Marseille : entretien d'un showroom (sols minéraux, tapis, vitrines, mobilier d'exposition). Créneaux hors clientèle, produits adaptés aux matériaux sensibles."
      />

      <ServicePageHero
        title="Showroom et boutique haut de gamme — entretien à Marseille"
        subtitle="Cas client — sols, tapis, miroirs et mobilier d'exposition"
        badge="Cas client · Commerces"
        imageSrc={IMAGES.nettoyageShowroomMarseille}
        imageAlt="Showroom lumineux à Marseille après entretien professionnel des sols et espaces d'exposition"
        breadcrumbs={[
          { label: 'Accueil', to: '/' },
          { label: 'Réalisations', to: '/realisations' },
          { label: 'Showroom boutique' },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-gray-700 leading-relaxed">
          <ScrollReveal>
            <h2 className="text-2xl font-black text-gray-900 mb-4">Contexte</h2>
            <p>
              Espace de vente haut de gamme à Marseille (prêt-à-porter / décoration) : sols minéraux
              lumineux, tapis texturés, portants de collections et grands miroirs. L&apos;enseigne
              demande une propreté irréprochable avant ouverture et entre les rendez-vous clients, sans
              détériorer les matériaux sensibles.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Intervention Nature Clean</h2>
            <BulletList
              lines={[
                'Aspiration haute précision des tapis d’accueil et assises en tissu clair',
                'Entretien des sols béton ciré / résine / pierre sans traces ni résidus glissants',
                'Dépoussiérage du mobilier d’exposition, tables de présentation et portants',
                'Nettoyage sans trace des miroirs et vitrines',
                'Créneaux calés sur les horaires d’ouverture ou les événements privés — matériel discret',
              ]}
            />
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <p>
              Le détail compte pour l&apos;expérience client : chaque surface contribue à l&apos;image de
              la marque. Nos équipes utilisent des produits professionnels maîtrisés, respectueux des
              fibres et de la qualité de l&apos;air intérieur.
            </p>
          </ScrollReveal>

          <div className="rounded-2xl overflow-hidden border border-gray-200">
            <ImageWithFallback
              src={IMAGES.nettoyageShowroomMarseille}
              alt="Nettoyage professionnel d'un showroom à Marseille — sols et espace d'exposition"
              className="w-full h-72 md:h-96 object-cover"
              loading="lazy"
              width={1200}
              height={675}
            />
          </div>

          <ScrollReveal delay={0.1}>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6">
              <p className="text-gray-800">
                <strong>Fréquence :</strong> entretien régulier (hebdomadaire) ou passage ponctuel avant
                lancement de collection / événement presse — sur devis après visite ou photos.
              </p>
            </div>
          </ScrollReveal>

          <div className="flex flex-wrap gap-3 pt-4">
            <Button asChild className="bg-green-700 hover:bg-green-800 font-bold">
              <Link to="/devis">
                Demander un devis
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="font-bold">
              <Link to="/blog/nettoyage-showroom-boutique-marseille" className="inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Article détaillé
              </Link>
            </Button>
            <Button asChild variant="outline" className="font-bold">
              <Link to="/services/nettoyage-commerces">Service commerces</Link>
            </Button>
            <Button asChild variant="outline" className="font-bold">
              <Link to="/realisations">Retour aux réalisations</Link>
            </Button>
            <Button asChild variant="outline" className="font-bold">
              <a href={PHONE_HREF} aria-label={ARIA_PHONE}>
                <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}