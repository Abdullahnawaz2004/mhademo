/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
// Layout & UI Components (direct imports to prevent barrel file bundle pollution)
import { Navbar } from './components/layout/Navbar';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { RouteScrollReset } from './components/ui/RouteScrollReset';
import { BackToTop } from './components/ui/BackToTop';
import { LazySection } from './components/ui/LazySection';

// Lazy loaded overlays
const QuoteDrawer = lazy(() => import('./components/modals/QuoteDrawer').then(m => ({ default: m.QuoteDrawer })));
const WelcomePopup = lazy(() => import('./components/ui/WelcomePopup').then(m => ({ default: m.WelcomePopup })));

// Home (static import for fast LCP)
import { Home } from './pages/Home';

// Lazy loaded secondary pages
const Footer = lazy(() => import('./components/layout/Footer').then(m => ({ default: m.Footer })));
const CookieConsent = lazy(() => import('./components/ui/CookieConsent').then(m => ({ default: m.CookieConsent })));
const CapabilitiesPage = lazy(() => import('./pages/CapabilitiesPage').then(m => ({ default: m.CapabilitiesPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then(m => ({ default: m.GalleryPage })));
const OEMPage = lazy(() => import('./pages/OEMPage').then(m => ({ default: m.OEMPage })));
const USALandingPage = lazy(() => import('./pages/USALandingPage').then(m => ({ default: m.USALandingPage })));
const MilitaryGearPage = lazy(() => import('./pages/MilitaryGearPage').then(m => ({ default: m.MilitaryGearPage })));
const PoliceGearPage = lazy(() => import('./pages/PoliceGearPage').then(m => ({ default: m.PoliceGearPage })));
const PoliceGlovesPage = lazy(() => import('./pages/PoliceGlovesPage').then(m => ({ default: m.PoliceGlovesPage })));
const TacticalGlovesPage = lazy(() => import('./pages/TacticalGlovesPage').then(m => ({ default: m.TacticalGlovesPage })));
const MilitaryGlovesPage = lazy(() => import('./pages/MilitaryGlovesPage').then(m => ({ default: m.MilitaryGlovesPage })));
const PilotGlovesPage = lazy(() => import('./pages/PilotGlovesPage').then(m => ({ default: m.PilotGlovesPage })));
const DressGlovesPage = lazy(() => import('./pages/DressGlovesPage').then(m => ({ default: m.DressGlovesPage })));
const LawEnforcementGearPage = lazy(() => import('./pages/LawEnforcementGearPage').then(m => ({ default: m.LawEnforcementGearPage })));
const TacticalWholesalePage = lazy(() => import('./pages/TacticalWholesalePage').then(m => ({ default: m.TacticalWholesalePage })));
const TacticalExporterPage = lazy(() => import('./pages/TacticalExporterPage').then(m => ({ default: m.TacticalExporterPage })));
const MaterialsPage = lazy(() => import('./pages/MaterialsPage').then(m => ({ default: m.MaterialsPage })));
const Contact = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const QuotePage = lazy(() => import('./pages/QuotePage').then(m => ({ default: m.QuotePage })));
const ProductsPage = lazy(() => import('./pages/ProductsPage').then(m => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));
const TacticalVestManufacturerPage = lazy(() => import('./pages/TacticalVestManufacturerPage').then(m => ({ default: m.TacticalVestManufacturerPage })));
const PlateCarrierManufacturerPage = lazy(() => import('./pages/PlateCarrierManufacturerPage').then(m => ({ default: m.PlateCarrierManufacturerPage })));
const TacticalGearManufacturerPage = lazy(() => import('./pages/TacticalGearManufacturerPage').then(m => ({ default: m.TacticalGearManufacturerPage })));
const SecuritySwatEquipmentPage = lazy(() => import('./pages/SecuritySwatEquipmentPage').then(m => ({ default: m.SecuritySwatEquipmentPage })));
const BulkTacticalGearOrdersPage = lazy(() => import('./pages/BulkTacticalGearOrdersPage').then(m => ({ default: m.BulkTacticalGearOrdersPage })));
const MilitaryTacticalVestPage = lazy(() => import('./pages/MilitaryTacticalVestPage').then(m => ({ default: m.MilitaryTacticalVestPage })));
const LowProfilePlateCarrierPage = lazy(() => import('./pages/LowProfilePlateCarrierPage').then(m => ({ default: m.LowProfilePlateCarrierPage })));
const TacticalPlatesGuidePage = lazy(() => import('./pages/TacticalPlatesGuidePage').then(m => ({ default: m.TacticalPlatesGuidePage })));
const TacticalBagPage = lazy(() => import('./pages/TacticalBagPage').then(m => ({ default: m.TacticalBagPage })));
const TacticalBackpackPage = lazy(() => import('./pages/TacticalBackpackPage').then(m => ({ default: m.TacticalBackpackPage })));
const TacticalDuffleBagPage = lazy(() => import('./pages/TacticalDuffleBagPage').then(m => ({ default: m.TacticalDuffleBagPage })));
const MilitaryBackpacksAssaultPacksPage = lazy(() => import('./pages/MilitaryBackpacksAssaultPacksPage').then(m => ({ default: m.MilitaryBackpacksAssaultPacksPage })));
const TacticalMedicalBagsPage = lazy(() => import('./pages/TacticalMedicalBagsPage').then(m => ({ default: m.TacticalMedicalBagsPage })));
const TacticalRangeBagPage = lazy(() => import('./pages/TacticalRangeBagPage').then(m => ({ default: m.TacticalRangeBagPage })));
const EmsParamedicPage = lazy(() => import('./pages/EmsParamedicPage').then(m => ({ default: m.EmsParamedicPage })));
const TacticalPouchManufacturerPage = lazy(() => import('./pages/TacticalPouchManufacturerPage').then(m => ({ default: m.TacticalPouchManufacturerPage })));
const IfakMedicalPouchesPage = lazy(() => import('./pages/IfakMedicalPouchesPage').then(m => ({ default: m.IfakMedicalPouchesPage })));
const MilitaryApparelPage = lazy(() => import('./pages/MilitaryApparelPage').then(m => ({ default: m.MilitaryApparelPage })));

// Lazy loaded blog posts
const BerryAmendmentBlogPost = lazy(() => import('./blog/BerryAmendmentBlogPost').then(m => ({ default: m.BerryAmendmentBlogPost })));
const TacticalGearManufacturingBlogPost = lazy(() => import('./blog/TacticalGearManufacturingBlogPost').then(m => ({ default: m.TacticalGearManufacturingBlogPost })));
const ChooseOEMManufacturerBlogPost = lazy(() => import('./blog/ChooseOEMManufacturerBlogPost').then(m => ({ default: m.ChooseOEMManufacturerBlogPost })));
const TacticalGearBuyersGuideBlogPost = lazy(() => import('./blog/TacticalGearBuyersGuideBlogPost').then(m => ({ default: m.TacticalGearBuyersGuideBlogPost })));
const TacticalBackpackBagsBlogPost = lazy(() => import('./blog/TacticalBackpackBagsBlogPost').then(m => ({ default: m.TacticalBackpackBagsBlogPost })));
const TacticalVestPoliceGearBlogPost = lazy(() => import('./blog/TacticalVestPoliceGearBlogPost').then(m => ({ default: m.TacticalVestPoliceGearBlogPost })));
const MilitaryUniformOEMSupplierBlogPost = lazy(() => import('./blog/MilitaryUniformOEMSupplierBlogPost').then(m => ({ default: m.MilitaryUniformOEMSupplierBlogPost })));
const ManufactureMilspecTacticalBagsBlogPost = lazy(() => import('./blog/ManufactureMilspecTacticalBagsBlogPost').then(m => ({ default: m.ManufactureMilspecTacticalBagsBlogPost })));
const PrivateLabelVsOEMBlogPost = lazy(() => import('./blog/PrivateLabelVsOEMBlogPost').then(m => ({ default: m.PrivateLabelVsOEMBlogPost })));
const TacticalFabricSelectionGuideBlogPost = lazy(() => import('./blog/TacticalFabricSelectionGuideBlogPost').then(m => ({ default: m.TacticalFabricSelectionGuideBlogPost })));
const DesigningEMSParamedicBagsBlogPost = lazy(() => import('./blog/DesigningEMSParamedicBagsBlogPost').then(m => ({ default: m.DesigningEMSParamedicBagsBlogPost })));
const EMSWorldExpoUSATakeawaysBlogPost = lazy(() => import('./blog/EMSWorldExpoUSATakeawaysBlogPost').then(m => ({ default: m.EMSWorldExpoUSATakeawaysBlogPost })));
const SevenStageQCProcessBlogPost = lazy(() => import('./blog/SevenStageQCProcessBlogPost').then(m => ({ default: m.SevenStageQCProcessBlogPost })));
const TacticalGearManufacturingUSBrandsBlogPost = lazy(() => import('./blog/TacticalGearManufacturingUSBrandsBlogPost').then(m => ({ default: m.TacticalGearManufacturingUSBrandsBlogPost })));
const TacticalGearSupplierUSDistributorsBlogPost = lazy(() => import('./blog/TacticalGearSupplierUSDistributorsBlogPost').then(m => ({ default: m.TacticalGearSupplierUSDistributorsBlogPost })));
const TacticalGearOEMAmericanBrandsBlogPost = lazy(() => import('./blog/TacticalGearOEMAmericanBrandsBlogPost').then(m => ({ default: m.TacticalGearOEMAmericanBrandsBlogPost })));
const CustomTacticalGearUSCompaniesBlogPost = lazy(() => import('./blog/CustomTacticalGearUSCompaniesBlogPost').then(m => ({ default: m.CustomTacticalGearUSCompaniesBlogPost })));
const TacticalGearExporterUSBlogPost = lazy(() => import('./blog/TacticalGearExporterUSBlogPost').then(m => ({ default: m.TacticalGearExporterUSBlogPost })));
const SourceTacticalGearInternationallyBlogPost = lazy(() => import('./blog/SourceTacticalGearInternationallyBlogPost').then(m => ({ default: m.SourceTacticalGearInternationallyBlogPost })));
const TacticalMollePouchesBlogPost = lazy(() => import('./blog/TacticalMollePouchesBlogPost').then(m => ({ default: m.TacticalMollePouchesBlogPost })));
const PlateCarrierArmorVestBlogPost = lazy(() => import('./blog/PlateCarrierArmorVestBlogPost').then(m => ({ default: m.PlateCarrierArmorVestBlogPost })));
const TacticalGearsAndBagsGuideBlogPost = lazy(() => import('./blog/TacticalGearsAndBagsGuideBlogPost').then(m => ({ default: m.TacticalGearsAndBagsGuideBlogPost })));
const MilitaryBagBackpackManufacturingBlogPost = lazy(() => import('./blog/MilitaryBagBackpackManufacturingBlogPost').then(m => ({ default: m.MilitaryBagBackpackManufacturingBlogPost })));
const ChoosingTacticalGearManufacturersBlogPost = lazy(() => import('./blog/ChoosingTacticalGearManufacturersBlogPost').then(m => ({ default: m.ChoosingTacticalGearManufacturersBlogPost })));
const HowToChooseTacticalVestBlogPost = lazy(() => import('./blog/HowToChooseTacticalVestBlogPost').then(m => ({ default: m.HowToChooseTacticalVestBlogPost })));
const UnderstandingModularTacticalVestBlogPost = lazy(() => import('./blog/UnderstandingModularTacticalVestBlogPost').then(m => ({ default: m.UnderstandingModularTacticalVestBlogPost })));
const SecurityVestManufacturingGuideBlogPost = lazy(() => import('./blog/SecurityVestManufacturingGuideBlogPost').then(m => ({ default: m.SecurityVestManufacturingGuideBlogPost })));
const ProfessionalSwatGearManufacturingBlogPost = lazy(() => import('./blog/ProfessionalSwatGearManufacturingBlogPost').then(m => ({ default: m.ProfessionalSwatGearManufacturingBlogPost })));
const HowToSelectBestPlateCarrierBlogPost = lazy(() => import('./blog/HowToSelectBestPlateCarrierBlogPost').then(m => ({ default: m.HowToSelectBestPlateCarrierBlogPost })));
const MilitaryTacticalVestSelectionGuideBlogPost = lazy(() => import('./blog/MilitaryTacticalVestSelectionGuideBlogPost').then(m => ({ default: m.MilitaryTacticalVestSelectionGuideBlogPost })));
const LoadBearingVestGuideBlogPost = lazy(() => import('./blog/LoadBearingVestGuideBlogPost').then(m => ({ default: m.LoadBearingVestGuideBlogPost })));
const LowProfilePlateCarrierBuyingGuideBlogPost = lazy(() => import('./blog/LowProfilePlateCarrierBuyingGuideBlogPost').then(m => ({ default: m.LowProfilePlateCarrierBuyingGuideBlogPost })));
const ExternalVestCarrierVsTraditionalBlogPost = lazy(() => import('./blog/ExternalVestCarrierVsTraditionalBlogPost').then(m => ({ default: m.ExternalVestCarrierVsTraditionalBlogPost })));

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hostname === 'mhaindustry.com') {
      window.location.replace('https://www.mhaindustry.com' + window.location.pathname + window.location.search);
    }
  }, []);

  const location = useLocation();

  const [isPakistan, setIsPakistan] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      if (searchParams.get('region') === 'pk' || searchParams.get('pk') === 'true') {
        return true;
      }
      const cached = sessionStorage.getItem('is_pakistan');
      if (cached !== null) {
        return cached === 'true';
      }
      try {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
          return false;
        }
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (tz === 'Asia/Karachi') {
          return true;
        }
      } catch (_) { }
    }
    return false;
  });

  const [isUS, setIsUS] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      if (searchParams.get('region') === 'us' || searchParams.get('us') === 'true') {
        return true;
      }
      const cached = sessionStorage.getItem('is_us');
      if (cached !== null) {
        return cached === 'true';
      }
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const usTimezones = [
          'America/New_York', 'America/Detroit', 'America/Kentucky/Louisville',
          'America/Kentucky/Monticello', 'America/Indiana/Indianapolis',
          'America/Indiana/Vincennes', 'America/Indiana/Winamac',
          'America/Indiana/Marengo', 'America/Indiana/Tell_City',
          'America/Indiana/Vevay', 'America/Chicago', 'America/Indiana/Knox',
          'America/Menominee', 'America/North_Dakota/Center',
          'America/North_Dakota/New_Salem', 'America/North_Dakota/Beulah',
          'America/Denver', 'America/Boise', 'America/Phoenix',
          'America/Los_Angeles', 'America/Anchorage', 'America/Juneau',
          'America/Sitka', 'America/Yakutat', 'America/Nome', 'America/Adak',
          'America/Metlakatla', 'Pacific/Honolulu'
        ];
        if (usTimezones.includes(tz) || tz.startsWith('US/')) {
          return true;
        }
      } catch (_) { }
    }
    return false;
  });

  useEffect(() => {
    const detectLocation = async () => {
      const searchParams = new URLSearchParams(window.location.search);
      if (searchParams.has('region') || searchParams.has('us') || searchParams.has('pk')) {
        return;
      }

      const cachedPk = sessionStorage.getItem('is_pakistan');
      const cachedUs = sessionStorage.getItem('is_us');
      if (cachedPk !== null && cachedUs !== null) return;

      const apis = [
        'https://api.country.is',
        'https://ipwho.is/'
      ];

      for (const api of apis) {
        try {
          const res = await fetch(api, { mode: 'cors' }).catch(() => null);
          if (!res || !res.ok) continue;
          const data = await res.json().catch(() => null);
          if (!data) continue;

          let countryCode = '';
          if (api.includes('country.is')) {
            countryCode = data.country;
          } else if (api.includes('ipwho')) {
            countryCode = data.country_code;
          }

          if (countryCode) {
            const code = countryCode.toUpperCase();
            const isPk = code === 'PK';
            const isUsCode = code === 'US';

            setIsPakistan(isPk);
            setIsUS(isUsCode);

            sessionStorage.setItem('is_pakistan', isPk ? 'true' : 'false');
            sessionStorage.setItem('is_us', isUsCode ? 'true' : 'false');
            break;
          }
        } catch (_) {
          // Silent fallback to avoid console error noise
        }
      }
    };

    const timer = setTimeout(() => {
      detectLocation();
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <>
      <Suspense fallback={null}>
        <WelcomePopup />
      </Suspense>
      <div className="scanline" />
      <ScrollProgress />
      <RouteScrollReset />
      <BackToTop />
      <Navbar isPakistan={isPakistan} />
      {location.search.includes('quote=open') && (
        <Suspense fallback={null}>
          <QuoteDrawer isPakistan={isPakistan} />
        </Suspense>
      )}
      <div className="overflow-x-hidden">
        <main>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Home isPakistan={isPakistan} />} />
              <Route path="/capabilities" element={<CapabilitiesPage />} />
              <Route path="/tactical-vests" element={<Navigate to="/tactical-vest-manufacturer" replace />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/gallery" element={isPakistan ? <Navigate to="/" replace /> : <GalleryPage />} />
              <Route path="/blog/ultimate-guide-tactical-gears-and-bags" element={<TacticalGearsAndBagsGuideBlogPost />} />
              <Route path="/blog/essential-tactical-gear-buyers-guide" element={<TacticalGearBuyersGuideBlogPost />} />
              <Route path="/blog/tactical-gear-manufacturing-for-us-brands" element={<TacticalGearManufacturingUSBrandsBlogPost />} />
              <Route path="/blog/tactical-gear-supplier-for-us-distributors" element={<TacticalGearSupplierUSDistributorsBlogPost />} />
              <Route path="/blog/tactical-gear-oem-for-american-brands" element={<TacticalGearOEMAmericanBrandsBlogPost />} />
              <Route path="/blog/custom-tactical-gear-for-us-companies" element={<CustomTacticalGearUSCompaniesBlogPost />} />
              <Route path="/blog/tactical-gear-exporter-to-the-united-states" element={<TacticalGearExporterUSBlogPost />} />
              <Route path="/blog/how-us-businesses-source-tactical-gear-internationally" element={<SourceTacticalGearInternationallyBlogPost />} />
              <Route path="/blog/tactical-molle-pouches-manufacturing-guide" element={<TacticalMollePouchesBlogPost />} />
              <Route path="/blog/plate-carrier-manufacturing-armor-vest-guide" element={<PlateCarrierArmorVestBlogPost />} />
              <Route path="/blog/military-bag-tactical-backpack-manufacturing" element={<MilitaryBagBackpackManufacturingBlogPost />} />
              <Route path="/blog/tactical-backpack-bags-guide" element={<TacticalBackpackBagsBlogPost />} />
              <Route path="/blog/tactical-vest-police-gear-manufacturing" element={<TacticalVestPoliceGearBlogPost />} />
              <Route path="/blog/military-uniforms-oem-tactical-gear" element={<MilitaryUniformOEMSupplierBlogPost />} />
              <Route path="/blog/choose-right-oem-tactical-gear-manufacturer" element={<ChooseOEMManufacturerBlogPost />} />
              <Route path="/blog/berry-amendment-compliance" element={<BerryAmendmentBlogPost />} />
              <Route path="/blog/tactical-gear-manufacturing-guide" element={<TacticalGearManufacturingBlogPost />} />
              <Route path="/blog/manufacture-milspec-tactical-bags" element={<ManufactureMilspecTacticalBagsBlogPost />} />
              <Route path="/blog/private-label-vs-oem-tactical-gear" element={<PrivateLabelVsOEMBlogPost />} />
              <Route path="/blog/tactical-fabric-selection-guide" element={<TacticalFabricSelectionGuideBlogPost />} />
              <Route path="/blog/designing-ems-paramedic-bags" element={<DesigningEMSParamedicBagsBlogPost />} />
              <Route path="/blog/ems-world-expo-usa-takeaways" element={<EMSWorldExpoUSATakeawaysBlogPost />} />
              <Route path="/blog/7-stage-qc-process-tactical-gear" element={<SevenStageQCProcessBlogPost />} />
              <Route path="/oem" element={<OEMPage />} />
              <Route path="/ems-paramedic-gear" element={<EmsParamedicPage />} />
              <Route path="/ems" element={<Navigate to="/ems-paramedic-gear" replace />} />
              <Route path="/paramedic-bags" element={<Navigate to="/ems-paramedic-gear" replace />} />
              <Route path="/medical-pouches" element={<Navigate to="/ems-paramedic-gear" replace />} />
              <Route path="/tactical-gear-manufacturer-usa" element={<USALandingPage />} />
              <Route path="/usa-landing" element={<Navigate to="/tactical-gear-manufacturer-usa" replace />} />
              <Route path="/military-gear-manufacturer" element={<MilitaryGearPage />} />
              <Route path="/military-gear" element={<Navigate to="/military-gear-manufacturer" replace />} />
              <Route path="/police-gear-manufacturer" element={<PoliceGearPage />} />
        <Route path="/police-gloves-manufacturer" element={<PoliceGlovesPage />} />
        <Route path="/police-gloves" element={<Navigate to="/police-gloves-manufacturer" replace />} />
        <Route path="/tactical-gloves-manufacturer" element={<TacticalGlovesPage />} />
        <Route path="/tactical-gloves" element={<Navigate to="/tactical-gloves-manufacturer" replace />} />
        <Route path="/military-gloves-manufacturer" element={<MilitaryGlovesPage />} />
        <Route path="/military-gloves" element={<Navigate to="/military-gloves-manufacturer" replace />} />
        <Route path="/pilot-gloves-manufacturer" element={<PilotGlovesPage />} />
        <Route path="/pilot-gloves" element={<Navigate to="/pilot-gloves-manufacturer" replace />} />
        <Route path="/flight-gloves" element={<Navigate to="/pilot-gloves-manufacturer" replace />} />
        <Route path="/aviation-gloves" element={<Navigate to="/pilot-gloves-manufacturer" replace />} />
        <Route path="/dress-gloves-manufacturer" element={<DressGlovesPage />} />
        <Route path="/dress-gloves" element={<Navigate to="/dress-gloves-manufacturer" replace />} />
        <Route path="/ceremonial-gloves" element={<Navigate to="/dress-gloves-manufacturer" replace />} />
        <Route path="/parade-gloves" element={<Navigate to="/dress-gloves-manufacturer" replace />} />
        <Route path="/cavalry-gloves" element={<Navigate to="/dress-gloves-manufacturer" replace />} />

              <Route path="/police-gear" element={<Navigate to="/police-gear-manufacturer" replace />} />
              <Route path="/law-enforcement-gear-manufacturer" element={<LawEnforcementGearPage />} />
              <Route path="/law-enforcement-gear" element={<Navigate to="/law-enforcement-gear-manufacturer" replace />} />
              <Route path="/tactical-gear-wholesale" element={<TacticalWholesalePage />} />
              <Route path="/tactical-wholesale" element={<Navigate to="/tactical-gear-wholesale" replace />} />
              <Route path="/tactical-gear-exporter" element={<TacticalExporterPage />} />
              <Route path="/tactical-exporter" element={<Navigate to="/tactical-gear-exporter" replace />} />
              <Route path="/process" element={<MaterialsPage />} />
              <Route path="/tactical-vest-manufacturer" element={<TacticalVestManufacturerPage />} />
              <Route path="/plate-carrier-manufacturer" element={<PlateCarrierManufacturerPage />} />
              <Route path="/tactical-gear-manufacturer" element={<TacticalGearManufacturerPage />} />
              <Route path="/security-tactical-equipment-manufacturer" element={<SecuritySwatEquipmentPage />} />
              <Route path="/security-swat-equipment" element={<Navigate to="/security-tactical-equipment-manufacturer" replace />} />
              <Route path="/bulk-tactical-gear-orders" element={<BulkTacticalGearOrdersPage />} />
              <Route path="/military-tactical-vest" element={<MilitaryTacticalVestPage />} />
              <Route path="/low-profile-plate-carrier" element={<LowProfilePlateCarrierPage />} />
              <Route path="/tactical-plates-guide" element={<TacticalPlatesGuidePage />} />
              <Route path="/tactical-bag" element={<TacticalBagPage />} />
              <Route path="/tactical-backpack" element={<TacticalBackpackPage />} />
              <Route path="/tactical-duffle-bag" element={<TacticalDuffleBagPage />} />
              <Route path="/military-backpacks-assault-packs" element={<MilitaryBackpacksAssaultPacksPage />} />
              <Route path="/tactical-medical-bags" element={<TacticalMedicalBagsPage />} />
              <Route path="/tactical-range-bag" element={<TacticalRangeBagPage />} />
              <Route path="/tactical-pouch-manufacturer" element={<TacticalPouchManufacturerPage />} />
              <Route path="/ifak-medical-pouches" element={<IfakMedicalPouchesPage />} />
              <Route path="/military-apparel" element={<MilitaryApparelPage />} />
              <Route path="/blog/choosing-tactical-gear-manufacturers" element={<ChoosingTacticalGearManufacturersBlogPost />} />
              <Route path="/blog/choose-tactical-vest-professional-use" element={<HowToChooseTacticalVestBlogPost />} />
              <Route path="/blog/understanding-modular-tactical-vest-systems" element={<UnderstandingModularTacticalVestBlogPost />} />
              <Route path="/blog/security-vest-manufacturing-guide" element={<SecurityVestManufacturingGuideBlogPost />} />
              <Route path="/blog/professional-swat-gear-manufacturing-process" element={<ProfessionalSwatGearManufacturingBlogPost />} />
              <Route path="/blog/how-to-select-best-plate-carrier" element={<HowToSelectBestPlateCarrierBlogPost />} />
              <Route path="/blog/military-tactical-vest-selection-guide" element={<MilitaryTacticalVestSelectionGuideBlogPost />} />
              <Route path="/blog/load-bearing-vest-guide-tactical-users" element={<LoadBearingVestGuideBlogPost />} />
              <Route path="/blog/low-profile-plate-carrier-buying-guide" element={<LowProfilePlateCarrierBuyingGuideBlogPost />} />
              <Route path="/blog/external-vest-carrier-vs-traditional-tactical-vest" element={<ExternalVestCarrierVsTraditionalBlogPost />} />
              <Route path="/get-quote" element={<Navigate to="/quote" replace />} />
              <Route path="/contact" element={<Contact isPakistan={isPakistan} />} />
              <Route path="/quote" element={<QuotePage />} />
              {/* Legacy WooCommerce 301/Fallback Redirect Routes */}
              <Route path="/product-category/tactical-gear/police-law-enforcement-gear/*" element={<Navigate to="/police-gear-manufacturer" replace />} />
              <Route path="/product-category/tactical-gear/bags-packs/*" element={<Navigate to="/blog/tactical-backpack-bags-guide" replace />} />
              <Route path="/product-category/tactical-gear/modular-pouches/*" element={<Navigate to="/blog/tactical-molle-pouches-manufacturing-guide" replace />} />
              <Route path="/product-category/tactical-gear/gloves/*" element={<Navigate to="/police-gloves-manufacturer" replace />} />
              <Route path="/product-category/tactical-gear/accessories/*" element={<Navigate to="/law-enforcement-gear-manufacturer" replace />} />
              <Route path="/product-category/tactical-gear/flannel-shirts/*" element={<Navigate to="/military-gear-manufacturer" replace />} />
              <Route path="/product-category/*" element={<Navigate to="/capabilities" replace />} />
              <Route path="/product/*" element={<Navigate to="/capabilities" replace />} />
              <Route path="/hello-world/*" element={<Navigate to="/blog" replace />} />
              <Route path="/shows/*" element={<Navigate to="/about" replace />} />
              <Route path="/shop/*" element={<Navigate to="/capabilities" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <LazySection minHeight="300px" id="site-footer">
          <Suspense fallback={null}>
            <Footer isPakistan={isPakistan} isUS={isUS} />
          </Suspense>
        </LazySection>
      </div>
      <Suspense fallback={null}>
        <CookieConsent />
      </Suspense>
    </>
  );
}
