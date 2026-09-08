/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';

// Layout & UI Components
import { Navbar, Footer } from './components/layout';
import { ScrollProgress, RouteScrollReset, BackToTop, GearLoader } from './components/ui';
import { QuoteDrawer } from './components/modals';

// Home (static import for fast LCP)
import { Home } from './pages/Home';

// Lazy loaded secondary pages
const CapabilitiesPage = lazy(() => import('./pages/CapabilitiesPage').then(m => ({ default: m.CapabilitiesPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPage })));
const OEMPage = lazy(() => import('./pages/OEMPage').then(m => ({ default: m.OEMPage })));
const USALandingPage = lazy(() => import('./pages/USALandingPage').then(m => ({ default: m.USALandingPage })));
const MilitaryGearPage = lazy(() => import('./pages/MilitaryGearPage').then(m => ({ default: m.MilitaryGearPage })));
const PoliceGearPage = lazy(() => import('./pages/PoliceGearPage').then(m => ({ default: m.PoliceGearPage })));
const LawEnforcementGearPage = lazy(() => import('./pages/LawEnforcementGearPage').then(m => ({ default: m.LawEnforcementGearPage })));
const TacticalWholesalePage = lazy(() => import('./pages/TacticalWholesalePage').then(m => ({ default: m.TacticalWholesalePage })));
const TacticalExporterPage = lazy(() => import('./pages/TacticalExporterPage').then(m => ({ default: m.TacticalExporterPage })));
const MaterialsPage = lazy(() => import('./pages/MaterialsPage').then(m => ({ default: m.MaterialsPage })));
const Contact = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const QuotePage = lazy(() => import('./pages/QuotePage').then(m => ({ default: m.QuotePage })));
const ProductsPage = lazy(() => import('./pages/ProductsPage').then(m => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));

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

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const isHome = window.location.pathname === '/' || window.location.pathname === '';
      const hasLoadedBefore = sessionStorage.getItem('app_loaded_before');
      if (isHome && !hasLoadedBefore) {
        sessionStorage.setItem('app_loaded_before', 'true');
        return true;
      }
    }
    return false;
  });

  return (
    <BrowserRouter>
      <AppContent isLoading={isLoading} setIsLoading={setIsLoading} />
    </BrowserRouter>
  );
}

function AppContent({ isLoading, setIsLoading }: { isLoading: boolean; setIsLoading: any }) {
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

    detectLocation();
  }, []);

  useEffect(() => {
    if (!isLoading && location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location, isLoading]);

  return (
    <>
      <div className="scanline" />
      <ScrollProgress />
      <RouteScrollReset />
      <BackToTop />
      <Navbar isPakistan={isPakistan} />
      <QuoteDrawer isPakistan={isPakistan} />
      <div className="overflow-x-hidden transform-gpu will-change-transform">
        <main>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Home isPakistan={isPakistan} />} />
              <Route path="/capabilities" element={<CapabilitiesPage />} />
              <Route path="/tactical-vests" element={<ProductsPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogPage />} />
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
              <Route path="/ems" element={<OEMPage />} />
              <Route path="/tactical-gear-manufacturer-usa" element={<USALandingPage />} />
              <Route path="/military-gear-manufacturer" element={<MilitaryGearPage />} />
              <Route path="/police-gear-manufacturer" element={<PoliceGearPage />} />
              <Route path="/law-enforcement-gear-manufacturer" element={<LawEnforcementGearPage />} />
              <Route path="/tactical-gear-wholesale" element={<TacticalWholesalePage />} />
              <Route path="/tactical-gear-exporter" element={<TacticalExporterPage />} />
              <Route path="/process" element={<MaterialsPage />} />
              <Route path="/contact" element={<Contact isPakistan={isPakistan} />} />
              <Route path="/quote" element={<QuotePage />} />
              {/* Legacy WooCommerce 301/Fallback Redirect Routes */}
              <Route path="/product-category/tactical-gear/police-law-enforcement-gear/*" element={<Navigate to="/police-gear-manufacturer" replace />} />
              <Route path="/product-category/tactical-gear/bags-packs/*" element={<Navigate to="/blog/tactical-backpack-bags-guide" replace />} />
              <Route path="/product-category/tactical-gear/modular-pouches/*" element={<Navigate to="/blog/tactical-molle-pouches-manufacturing-guide" replace />} />
              <Route path="/product-category/tactical-gear/gloves/*" element={<Navigate to="/capabilities" replace />} />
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
        <Footer isPakistan={isPakistan} isUS={isUS} />
      </div>
      <AnimatePresence>
        {isLoading && <GearLoader key="loader" setIsLoading={setIsLoading} />}
      </AnimatePresence>
    </>
  );
}
