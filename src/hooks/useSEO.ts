import { useEffect } from 'react';

export interface SEOProps {
  title: string;
  description: string;
  keywords: string;
  ogImage?: string;
  canonical?: string;
  jsonLd?: object | object[];
  noIndex?: boolean;
}

export const useSEO = ({ title, description, keywords, ogImage = '/hero-1.webp', canonical, jsonLd, noIndex = false }: SEOProps) => {
  useEffect(() => {
    // Title
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.replace(/\[|\]|"/g, ' ').trim().split(/\s+/);
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      (el as any)[attr] = value;
    };

    // Standard
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="keywords"]', 'content', keywords);
    
    // Robots meta tag for canonical/noindex strategy on filtered views
    setMeta('meta[name="robots"]', 'content', noIndex ? 'noindex, follow' : 'index, follow');

    // OG
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:image"]', 'content', ogImage);
    // Twitter
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', ogImage);

    // Canonical (default to clean current URL if not explicitly provided, strictly ensuring preferred www domain)
    let rawOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://www.mhaindustry.com';
    if (rawOrigin.includes('mhaindustry.com') && !rawOrigin.includes('www.mhaindustry.com')) {
      rawOrigin = rawOrigin.replace('mhaindustry.com', 'www.mhaindustry.com');
    }
    let activeCanonical = canonical
      ? canonical.replace('https://mhaindustry.com', 'https://www.mhaindustry.com')
      : (rawOrigin + window.location.pathname);

    if (activeCanonical === 'https://www.mhaindustry.com') {
      activeCanonical = 'https://www.mhaindustry.com/';
    }

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) { 
      link = document.createElement('link'); 
      link.rel = 'canonical'; 
      document.head.appendChild(link); 
    }
    link.href = activeCanonical;

    // Sync hreflang tags to active canonical URL to eliminate conflicts
    const setHreflang = (lang: string, href: string) => {
      let hLink = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`) as HTMLLinkElement | null;
      if (!hLink) {
        hLink = document.createElement('link');
        hLink.rel = 'alternate';
        hLink.setAttribute('hreflang', lang);
        document.head.appendChild(hLink);
      }
      hLink.href = href;
    };
    setHreflang('en-us', activeCanonical);
    setHreflang('x-default', activeCanonical);

    // Dynamic JSON-LD injection (reuses pre-rendered tag if present to avoid duplicate schema items)
    let jsonLdScript = document.querySelector('script[data-dynamic-seo="true"]') as HTMLScriptElement | null;
    let isCreatedByHook = false;

    if (jsonLd) {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.type = 'application/ld+json';
        jsonLdScript.setAttribute('data-dynamic-seo', 'true');
        document.head.appendChild(jsonLdScript);
        isCreatedByHook = true;
      }
      jsonLdScript.textContent = JSON.stringify(jsonLd);
    } else if (jsonLdScript && jsonLdScript.parentNode) {
      jsonLdScript.parentNode.removeChild(jsonLdScript);
    }

    return () => {
      if (isCreatedByHook && jsonLdScript && jsonLdScript.parentNode) {
        jsonLdScript.parentNode.removeChild(jsonLdScript);
      }
    };
  }, [title, description, keywords, ogImage, canonical, jsonLd, noIndex]);
};

