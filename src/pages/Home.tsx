import React, { lazy, Suspense } from 'react';
import { useSEO } from '../hooks/useSEO';
import { LazySection } from '../components/ui/LazySection';
import { Hero } from '../components/home/Hero';
import { StatsForge } from '../components/home/StatsForge';

// Code-split below-the-fold home sections to eliminate unused JavaScript on initial load
const ShotShowBanner = lazy(() => import('../components/home/ShotShowBanner').then(m => ({ default: m.ShotShowBanner })));
const WhyChooseUs = lazy(() => import('../components/home/WhyChooseUs').then(m => ({ default: m.WhyChooseUs })));
const ServiceCards = lazy(() => import('../components/home/ServiceCards').then(m => ({ default: m.ServiceCards })));
const ProductTable = lazy(() => import('../components/home/ProductTable').then(m => ({ default: m.ProductTable })));
const ViewCatalogue = lazy(() => import('../components/home/ViewCatalogue').then(m => ({ default: m.ViewCatalogue })));
const StrategicCapabilities = lazy(() => import('../components/home/StrategicCapabilities').then(m => ({ default: m.StrategicCapabilities })));
const CoreTechnologies = lazy(() => import('../components/home/CoreTechnologies').then(m => ({ default: m.CoreTechnologies })));
const MaterialsTech = lazy(() => import('../components/home/MaterialsTech').then(m => ({ default: m.MaterialsTech })));
const Exhibitions = lazy(() => import('../components/home/Exhibitions').then(m => ({ default: m.Exhibitions })));
const ExhibitionShowcase = lazy(() => import('../components/home/ExhibitionShowcase').then(m => ({ default: m.ExhibitionShowcase })));
const Contact = lazy(() => import('../components/home/ContactSection').then(m => ({ default: m.ContactSection })));
const ImportantNotice = lazy(() => import('../components/modals/ImportantNotice').then(m => ({ default: m.ImportantNotice })));

export const Home = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  useSEO({
    title: 'Tactical Gear Manufacturer USA | MHA Industry',
    description: 'MHA Industry is a tactical gear manufacturer and OEM supplier serving military, law enforcement, security and tactical markets with custom bags, equipment and private-label manufacturing.',
    keywords: 'tactical gear manufacturer, tactical gear manufacturer USA, tactical gear OEM manufacturer, tactical gear supplier, military gear manufacturer, military equipment manufacturer, tactical equipment supplier, tactical gear wholesale, private label tactical gear, custom tactical gear manufacturer, tactical bags manufacturer, tactical vest manufacturer, military uniform manufacturer, police gear manufacturer, law enforcement gear manufacturer, tactical pouch manufacturer, tactical backpack manufacturer, MOLLE pouch manufacturer, Sialkot tactical exporter',
    canonical: 'https://www.mhaindustry.com/',
    ogImage: '/og-logo.webp',
  });

  return (
    <>
      <Hero isPakistan={isPakistan} />

      <LazySection minHeight="280px" id="shot-show-banner">
        <Suspense fallback={null}>
          <ShotShowBanner />
        </Suspense>
      </LazySection>

      <StatsForge />

      <LazySection minHeight="500px" id="why-choose-us">
        <Suspense fallback={null}>
          <WhyChooseUs />
        </Suspense>
      </LazySection>

      <LazySection minHeight="600px" id="services">
        <Suspense fallback={null}>
          <ServiceCards isPakistan={isPakistan} />
        </Suspense>
      </LazySection>

      {!isPakistan && (
        <LazySection minHeight="700px" id="products">
          <Suspense fallback={null}>
            <ProductTable />
          </Suspense>
        </LazySection>
      )}

      {!isPakistan && (
        <LazySection minHeight="400px" id="catalogue">
          <Suspense fallback={null}>
            <ViewCatalogue />
          </Suspense>
        </LazySection>
      )}

      <LazySection minHeight="600px" id="capabilities-specialized">
        <Suspense fallback={null}>
          <StrategicCapabilities />
        </Suspense>
      </LazySection>

      <LazySection minHeight="500px" id="core-technologies">
        <Suspense fallback={null}>
          <CoreTechnologies />
        </Suspense>
      </LazySection>

      <LazySection minHeight="400px" id="materials-technologies">
        <Suspense fallback={null}>
          <MaterialsTech />
        </Suspense>
      </LazySection>

      <LazySection minHeight="400px" id="exhibitions">
        <Suspense fallback={null}>
          <Exhibitions />
        </Suspense>
      </LazySection>

      <LazySection minHeight="500px" id="exhibition-showcase">
        <Suspense fallback={null}>
          <ExhibitionShowcase />
        </Suspense>
      </LazySection>

      <LazySection minHeight="600px" id="contact">
        <Suspense fallback={null}>
          <Contact isPakistan={isPakistan} />
        </Suspense>
      </LazySection>

      <LazySection minHeight="200px" id="important-notice">
        <Suspense fallback={null}>
          <ImportantNotice />
        </Suspense>
      </LazySection>
    </>
  );
};


