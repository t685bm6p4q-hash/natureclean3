import { createBrowserRouter, Navigate } from 'react-router';

// Layouts
import { RootLayout } from '@/app/layouts/RootLayout';
import { RouteErrorFallback } from '@/app/components/RouteErrorFallback';

// Fallback component
function RouteFallback() {
  return null;
}

// Home + devis eagerly loaded — CTA conversion, évite lazy chunk + reload (chunkLoadError)
import { Home } from '@/app/pages/Home';
import { QuotePage } from '@/app/pages/QuotePage';
import { MerciPage } from '@/app/pages/MerciPage';
// 404 eager — le prerender Puppeteer (dist/404.html) ne doit pas attendre un chunk lazy (timeout Vercel).
import { NotFoundPage } from '@/app/pages/NotFoundPage';

// ProtectedRoute wrapper for admin pages
import { ProtectedRoute } from '@/app/components/ProtectedRoute';
import { createElement } from 'react';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    errorElement: createElement(RouteErrorFallback),
    HydrateFallback: RouteFallback,
    children: [
      { index: true, Component: Home },
      { path: 'services', lazy: () => import('@/app/pages/ServicesPage').then(m => ({ Component: m.ServicesPage })) },
      { path: 'services/entretien-bureaux', lazy: () => import('@/app/pages/services/EntretienBureauxPage').then(m => ({ Component: m.EntretienBureauxPage })) },
      { path: 'services/nettoyage-cabinet-medical-marseille', lazy: () => import('@/app/pages/services/NettoyageCabinetMedicalMarseillePage').then(m => ({ Component: m.NettoyageCabinetMedicalMarseillePage })) },
      { path: 'services/nettoyage-commerces', lazy: () => import('@/app/pages/services/NettoyageCommercesPage').then(m => ({ Component: m.NettoyageCommercesPage })) },
      { path: 'services/remise-etat-urgence-commerce', lazy: () => import('@/app/pages/services/RemiseEtatUrgenceCommercePage').then(m => ({ Component: m.RemiseEtatUrgenceCommercePage })) },
      { path: 'services/nettoyage-coproprietes', lazy: () => import('@/app/pages/services/NettoyageCoproprietesPage').then(m => ({ Component: m.NettoyageCoproprietesPage })) },
      { path: 'services/nettoyage-chantiers', lazy: () => import('@/app/pages/services/NettoyageChantiersPage').then(m => ({ Component: m.NettoyageChantiersPage })) },
      { path: 'services/nettoyage-evenementiel', lazy: () => import('@/app/pages/services/NettoyageEvenementielPage').then(m => ({ Component: m.NettoyageEvenementielPage })) },
      { path: 'services/remise-etat-sols', lazy: () => import('@/app/pages/services/RemiseEtatSolsPage').then(m => ({ Component: m.RemiseEtatSolsPage })) },
      { path: 'services/nettoyage-graffitis', lazy: () => import('@/app/pages/services/NettoyageGraffitisPage').then(m => ({ Component: m.NettoyageGraffitisPage })) },
      { path: 'services/nettoyage-vitre', lazy: () => import('@/app/pages/NettoyageVitrePage').then(m => ({ Component: m.NettoyageVitrePage })) },
      { path: 'services/nettoyage-diogene', lazy: () => import('@/app/pages/services/NettoyageDiogenePage').then(m => ({ Component: m.NettoyageDiogenePage })) },
      { path: 'services/nettoyage-gros-chantiers', lazy: () => import('@/app/pages/services/NettoyageGrosChantiersPage').then(m => ({ Component: m.NettoyageGrosChantiersPage })) },
      { path: 'nettoyage-particuliers', Component: () => createElement(Navigate, { to: '/services', replace: true }) },
      { path: 'a-propos', lazy: () => import('@/app/pages/NatureCleanEcoPage').then(m => ({ Component: m.NatureCleanEcoPage })) },
      { path: 'realisations', lazy: () => import('@/app/pages/RealisationsPage').then(m => ({ Component: m.RealisationsPage })) },
      { path: 'realisations/cas/magasin-centre-ville', lazy: () => import('@/app/pages/realisations/CasMagasinCentreVillePage').then(m => ({ Component: m.CasMagasinCentreVillePage })) },
      { path: 'realisations/cas/cabinet-medical-marseille', lazy: () => import('@/app/pages/realisations/CasCabinetMedicalMarseillePage').then(m => ({ Component: m.CasCabinetMedicalMarseillePage })) },
      { path: 'realisations/cas/showroom-boutique-marseille', lazy: () => import('@/app/pages/realisations/CasShowroomBoutiqueMarseillePage').then(m => ({ Component: m.CasShowroomBoutiqueMarseillePage })) },
      { path: 'actualites', lazy: () => import('@/app/pages/ActualitesPage').then(m => ({ Component: m.ActualitesPage })) },
      { path: 'devis', Component: QuotePage },
      { path: 'merci', Component: MerciPage },
      { path: 'contact', lazy: () => import('@/app/pages/ContactPage').then(m => ({ Component: m.ContactPage })) },
      { path: 'zones-intervention', lazy: () => import('@/app/pages/ZonesInterventionPage').then(m => ({ Component: m.ZonesInterventionPage })) },
      { path: 'admin/login', lazy: () => import('@/app/pages/AdminLoginPage').then(m => ({ Component: m.AdminLoginPage })) },
      {
        path: 'admin/pilotage',
        lazy: () => import('@/app/pages/AdminPilotagePage').then(m => ({
          element: createElement(ProtectedRoute, null, createElement(m.AdminPilotagePage))
        }))
      },
      { path: 'blog', lazy: () => import('@/app/pages/Blog').then(m => ({ Component: m.Blog })) },
      { path: 'blog/etat-des-lieux-sortie-marseille', lazy: () => import('@/app/pages/blog/EtatLieuxSortie').then(m => ({ Component: m.EtatLieuxSortie })) },
      { path: 'blog/nettoyage-apres-sinistre', lazy: () => import('@/app/pages/blog/NettoyageApresSinistre').then(m => ({ Component: m.NettoyageApresSinistre })) },
      { path: 'blog/normes-nettoyage-chantier-2025', lazy: () => import('@/app/pages/blog/NormesChantier2025').then(m => ({ Component: m.NormesChantier2025 })) },
      { path: 'blog/checklist-nettoyage-copropriete-syndic', lazy: () => import('@/app/pages/blog/ChecklistCoproSyndic').then(m => ({ Component: m.ChecklistCoproSyndic })) },
      { path: 'blog/budget-nettoyage-bureaux-marseille-2026', lazy: () => import('@/app/pages/blog/BudgetBureaux2026').then(m => ({ Component: m.BudgetBureaux2026 })) },
      { path: 'blog/devis-nettoyage-marseille-guide', lazy: () => import('@/app/pages/blog/DevisNettoyageMarseille').then(m => ({ Component: m.DevisNettoyageMarseille })) },
      { path: 'blog/nettoyage-ecologique-produits-bio-entreprise', lazy: () => import('@/app/pages/blog/NettoyageEcologiqueEntreprise').then(m => ({ Component: m.NettoyageEcologiqueEntreprise })) },
      { path: 'blog/faq-nettoyage-terrasse-marseille', lazy: () => import('@/app/pages/blog/NettoyageTerrasseMarseille').then(m => ({ Component: m.NettoyageTerrasseMarseille })) },
      { path: 'blog/nettoyage-graffitis-grande-surface-marseille', lazy: () => import('@/app/pages/blog/NettoyageGraffitisCarrefour').then(m => ({ Component: m.NettoyageGraffitisCarrefour })) },
      { path: 'blog/nettoyage-galerie-art-marseille', lazy: () => import('@/app/pages/blog/NettoyageGalerieArtMarseille').then(m => ({ Component: m.NettoyageGalerieArtMarseille })) },
      { path: 'blog/nettoyage-showroom-boutique-marseille', lazy: () => import('@/app/pages/blog/NettoyageShowroomBoutiqueMarseille').then(m => ({ Component: m.NettoyageShowroomBoutiqueMarseille })) },
      // Geo landing pages
      // ⚠️ MARSEILLE — mot-clé principal
      { path: 'nettoyage-bureaux-marseille', lazy: () => import('@/app/pages/geo/NettoyageBureauxMarseillePage').then(m => ({ Component: m.NettoyageBureauxMarseillePage })) },
      {
        path: 'nettoyage-industriel-marseille',
        Component: () => createElement(Navigate, { to: '/services/nettoyage-chantiers', replace: true }),
      },
      {
        path: 'nettoyage-fin-chantier-marseille',
        Component: () => createElement(Navigate, { to: '/services/nettoyage-chantiers', replace: true }),
      },
      { path: 'nettoyage-medical-marseille', Component: () => createElement(Navigate, { to: '/services/nettoyage-cabinet-medical-marseille', replace: true }) },
      { path: 'nettoyage-bureaux-aix-en-provence', lazy: () => import('@/app/pages/geo/NettoyageBureauxAixPage').then(m => ({ Component: m.NettoyageBureauxAixPage })) },
      { path: 'nettoyage-coproprietes-aubagne', lazy: () => import('@/app/pages/geo/NettoyageCoproprietesAubagnePage').then(m => ({ Component: m.NettoyageCoproprietesAubagnePage })) },
      { path: 'nettoyage-coproprietes-la-ciotat', lazy: () => import('@/app/pages/geo/NettoyageCoproprietesLaCiotatPage').then(m => ({ Component: m.NettoyageCoproprietesLaCiotatPage })) },
      { path: 'politique-de-confidentialite', lazy: () => import('@/app/pages/PolitiqueConfidentialitePage').then(m => ({ Component: m.PolitiqueConfidentialitePage })) },
      { path: 'mentions-legales', lazy: () => import('@/app/pages/MentionsLegalesPage').then(m => ({ Component: m.MentionsLegalesPage })) },
      {
        path: 'admin/audits',
        lazy: () => import('@/app/pages/admin/AdminAuditsPage').then(m => ({ Component: m.AdminAuditsPage })),
      },
      {
        path: 'admin/site-audit',
        Component: () => createElement(Navigate, { to: '/admin/audits', replace: true }),
      },
      {
        path: 'admin/security-audit',
        Component: () => createElement(Navigate, { to: '/admin/audits?tab=security', replace: true }),
      },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);
