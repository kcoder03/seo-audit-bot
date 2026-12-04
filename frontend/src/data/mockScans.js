/**
 * Mock Data Contract for Phase 03 (UI-First Development)
 *
 * This file defines the exact JSON shape agreed between the React frontend
 * and the upcoming FastAPI backend (Phase 06D). Every screen in Phase 03 reads
 * from this contract so swapping mock calls for real API calls later requires
 * zero UI restructuring.
 */

export const SAMPLE_URLS = [
  {
    label: 'thedetailingmafia.com',
    url: 'https://www.thedetailingmafia.com/',
    tag: 'Live Benchmark',
  },
  {
    label: 'react-saas-demo.dev',
    url: 'https://react-saas-demo.dev/',
    tag: 'React SPA',
  },
  {
    label: 'unreachable-demo.test',
    url: 'https://unreachable-demo.test/',
    tag: 'Test Error State',
  },
];

export const MOCK_SCANS = {
  'https://www.thedetailingmafia.com/': {
    scan_id: 'scan_tdm_001',
    url: 'https://www.thedetailingmafia.com/',
    domain: 'thedetailingmafia.com',
    status: 'completed',
    error: null,
    created_at: '2026-11-26T14:25:00Z',
    duration_ms: 4280,
    fetch_method: 'http',
    overall_score: 74,
    grade_label: 'Needs Work',
    summary: {
      total_checks: 10,
      passed: 5,
      warnings: 3,
      critical: 2,
    },
    serp_preview: {
      before: {
        title: 'Car Detailing and Car Cleaning Services in Delhi NCR, India',
        url_display: 'https://www.thedetailingmafia.com',
        description:
          'Get Car Detailing Services in Delhi, Noida, Punjab & all over India, also you can take a Car detailing Franchise and start your own business with us. We Provide Car Cleaning Services, Car Wash, car polish, PPF, Ceramic/Graphene coating services & all. Search Car Detailing Services near me & get The Detailing Mafia services.',
      },
      after: {
        title: 'Car Detailing, PPF & Ceramic Coating in India | The Detailing Mafia',
        url_display: 'https://www.thedetailingmafia.com',
        description:
          'Premium car detailing, PPF, ceramic coating, and car wash services across Delhi NCR & India. Book an expert detailing studio or explore franchise options.',
      },
    },
    performance: {
      mobile_score: 72,
      desktop_score: 74,
      core_web_vitals: {
        lcp: '1.5s',
        inp: '179ms',
        cls: '0.23',
        assessment: 'fail',
      },
    },
    checks: [
      {
        id: 'meta_description',
        name: 'Meta Description',
        category: 'On-Page SEO',
        status: 'fail',
        severity: 'high',
        impact_rank: 1,
        evidence:
          'Meta description is 325 characters long (recommended: 120–160 characters). Google truncates it mid-sentence in search results.',
        why_it_matters:
          'Your meta description is your sales pitch on Google Search. When it exceeds ~160 characters, Google cuts it off with "..." and hides your call to action, lowering click-through rate.',
        ai_fix: {
          summary:
            'Shorten the description to 148 characters while keeping your core services (car detailing, PPF, ceramic coating) and franchise CTA.',
          ready_to_paste_code:
            '<meta name="description" content="Premium car detailing, PPF, ceramic coating, and car wash services across Delhi NCR & India. Book an expert detailing studio or explore franchise options." />',
          image_fixes: [],
        },
      },
      {
        id: 'page_speed_cwv',
        name: 'Page Speed & Core Web Vitals',
        category: 'Performance',
        status: 'fail',
        severity: 'high',
        impact_rank: 2,
        evidence:
          'Mobile PageSpeed: 72/100, Desktop: 74/100. Cumulative Layout Shift (CLS) is 0.23 (failing the <= 0.10 threshold).',
        why_it_matters:
          'Slow mobile loads and shifting page elements frustrate visitors and directly hurt Google rankings—especially when 70%+ of traffic comes from mobile.',
        ai_fix: {
          summary:
            'Add explicit width/height attributes to hero and banner images to stop layout shifts (CLS), and compress/lazy-load below-the-fold images.',
          ready_to_paste_code:
            '<img src="/assets/hero-ppf.webp" width="1200" height="630" loading="eager" alt="Paint protection film application on sports car" />',
          image_fixes: [],
        },
      },
      {
        id: 'heading_structure',
        name: 'Heading Structure (H1–H6)',
        category: 'On-Page SEO',
        status: 'warning',
        severity: 'medium',
        impact_rank: 3,
        evidence:
          'Found 1 skipped heading level (H2 jumping to H4) and 2 empty heading tags without text content.',
        why_it_matters:
          'Search engines and AI assistants use headings as the outline of your page. Skipped or blank heading tags confuse topic hierarchy and hurt accessibility.',
        ai_fix: {
          summary:
            'Keep one descriptive <h1> at the top, replace empty heading tags with <div>/<span> styling elements, and step cleanly H1 -> H2 -> H3.',
          ready_to_paste_code:
            '<h1>Car Detailing &amp; Paint Protection Film Services in India</h1>\n<h2>Our Core Detailing Services</h2>\n<h3>Ceramic &amp; Graphene Coating</h3>',
          image_fixes: [],
        },
      },
      {
        id: 'image_alt_text',
        name: 'Image Alt Attributes',
        category: 'On-Page SEO',
        status: 'warning',
        severity: 'medium',
        impact_rank: 4,
        evidence:
          'Checked 21 images: 19 have alt text, 2 promotional slider images have empty alt="" attributes.',
        why_it_matters:
          'Alt text helps Google Images understand what your photos show and allows screen readers to describe images to visually impaired users.',
        ai_fix: {
          summary:
            'Gemini Vision inspected the 2 images missing alt text and generated concise, descriptive attributes below.',
          ready_to_paste_code:
            '<img src="/assets/images/grand-opening-ppf.webp" alt="Black luxury sedan with gloss ceramic coating in detailing studio" />\n<img src="/assets/images/franchise-studio.webp" alt="Technician applying paint protection film to car hood" />',
          image_fixes: [
            {
              image_url: 'https://www.thedetailingmafia.com/assets/images/grand-opening-ppf.webp',
              current_alt: '',
              suggested_alt: 'Black luxury sedan with gloss ceramic coating in detailing studio',
              ready_to_paste_html:
                '<img src="/assets/images/grand-opening-ppf.webp" alt="Black luxury sedan with gloss ceramic coating in detailing studio" />',
            },
            {
              image_url: 'https://www.thedetailingmafia.com/assets/images/franchise-studio.webp',
              current_alt: '',
              suggested_alt: 'Technician applying paint protection film to car hood',
              ready_to_paste_html:
                '<img src="/assets/images/franchise-studio.webp" alt="Technician applying paint protection film to car hood" />',
            },
          ],
        },
      },
      {
        id: 'broken_links',
        name: 'Broken Links & Link Profile',
        category: 'Links & Navigation',
        status: 'warning',
        severity: 'low',
        impact_rank: 5,
        evidence:
          'Found 146 total links (132 internal, 12 external follow, 2 external nofollow). 2 external partner links returned HTTP 404.',
        why_it_matters:
          'Broken links create dead ends for users and waste search crawler budget.',
        ai_fix: {
          summary:
            'Update or remove the 2 external links returning HTTP 404 (found in footer partner badges).',
          ready_to_paste_code: null,
          image_fixes: [],
        },
      },
      {
        id: 'title_tag',
        name: 'Title Tag',
        category: 'On-Page SEO',
        status: 'pass',
        severity: 'none',
        impact_rank: 6,
        evidence:
          'Title tag present (59 characters): "Car Detailing and Car Cleaning Services in Delhi NCR, India".',
        why_it_matters:
          'The title tag is the strongest on-page signal for search rankings and the main clickable headline on Google.',
        ai_fix: {
          summary:
            'Your current title length (59 chars) is already within the optimal 50–60 character window. Optional brand-first polish shown in SERP Preview.',
          ready_to_paste_code: null,
          image_fixes: [],
        },
      },
      {
        id: 'mobile_viewport',
        name: 'Mobile Readiness / Viewport',
        category: 'Mobile & Usability',
        status: 'pass',
        severity: 'none',
        impact_rank: 7,
        evidence:
          'Found valid viewport meta tag: <meta name="viewport" content="width=device-width, initial-scale=1.0">.',
        why_it_matters:
          'Google uses mobile-first indexing, so pages must scale cleanly to phone screens.',
        ai_fix: {
          summary: 'No changes needed—mobile viewport meta tag is properly configured.',
          ready_to_paste_code: null,
          image_fixes: [],
        },
      },
      {
        id: 'https_canonical',
        name: 'HTTPS, Canonical & Indexability',
        category: 'Technical SEO',
        status: 'pass',
        severity: 'none',
        impact_rank: 8,
        evidence:
          'HTTPS active with redirect from HTTP; canonical points to https://www.thedetailingmafia.com/; no noindex directives.',
        why_it_matters:
          'HTTPS protects users and builds trust, while canonical tags prevent duplicate-URL indexing penalties.',
        ai_fix: {
          summary: 'No changes needed—HTTPS, canonical URL, and indexability look healthy.',
          ready_to_paste_code: null,
          image_fixes: [],
        },
      },
      {
        id: 'crawlability',
        name: 'Crawlability (robots.txt & sitemap.xml)',
        category: 'Technical SEO',
        status: 'pass',
        severity: 'none',
        impact_rank: 9,
        evidence:
          'Accessible robots.txt allows major search and AI crawlers; valid sitemap.xml found at /sitemap.xml.',
        why_it_matters:
          'Search engines rely on robots.txt and sitemap.xml to discover and prioritize your pages efficiently.',
        ai_fix: {
          summary: 'No changes needed—crawl directives and XML sitemap are accessible.',
          ready_to_paste_code: null,
          image_fixes: [],
        },
      },
      {
        id: 'structured_data',
        name: 'Structured Data (JSON-LD)',
        category: 'Technical SEO',
        status: 'pass',
        severity: 'none',
        impact_rank: 10,
        evidence:
          'Detected valid JSON-LD Schema.org markup for AutomotiveBusiness.',
        why_it_matters:
          'Structured data helps Google show rich snippets and helps AI search engines verify your business entity.',
        ai_fix: {
          summary: 'Valid AutomotiveBusiness JSON-LD detected. Consider adding FAQPage schema on service pages later.',
          ready_to_paste_code: null,
          image_fixes: [],
        },
      },
    ],
  },

  'https://react-saas-demo.dev/': {
    scan_id: 'scan_react_002',
    url: 'https://react-saas-demo.dev/',
    domain: 'react-saas-demo.dev',
    status: 'completed',
    error: null,
    created_at: '2026-11-27T09:10:00Z',
    duration_ms: 6840,
    fetch_method: 'headless_browser',
    overall_score: 62,
    grade_label: 'Needs Work',
    summary: {
      total_checks: 10,
      passed: 4,
      warnings: 2,
      critical: 4,
    },
    serp_preview: {
      before: {
        title: 'React App',
        url_display: 'https://react-saas-demo.dev',
        description: 'No meta description found on page.',
      },
      after: {
        title: 'CloudPulse — Real-Time API Monitoring for Engineering Teams',
        url_display: 'https://react-saas-demo.dev',
        description:
          'Monitor API latency, uptime, and error spikes in real time. Set up smart Slack alerts in under 2 minutes with CloudPulse.',
      },
    },
    performance: {
      mobile_score: 68,
      desktop_score: 86,
      core_web_vitals: {
        lcp: '2.9s',
        inp: '140ms',
        cls: '0.04',
        assessment: 'needs_improvement',
      },
    },
    checks: [
      {
        id: 'title_tag',
        name: 'Title Tag',
        category: 'On-Page SEO',
        status: 'fail',
        severity: 'high',
        impact_rank: 1,
        evidence:
          'Default placeholder title detected: "React App" (9 characters).',
        why_it_matters:
          'Generic titles like "React App" tell Google nothing about what your product does and waste your #1 keyword slot.',
        ai_fix: {
          summary:
            'Replace the default Vite/CRA title with a keyword-rich 59-character product title.',
          ready_to_paste_code:
            '<title>CloudPulse — Real-Time API Monitoring for Engineering Teams</title>',
          image_fixes: [],
        },
      },
      {
        id: 'meta_description',
        name: 'Meta Description',
        category: 'On-Page SEO',
        status: 'fail',
        severity: 'high',
        impact_rank: 2,
        evidence: 'No <meta name="description"> tag found in <head>.',
        why_it_matters:
          'Without a meta description, Google scrapes random UI text from your React app to show in search results.',
        ai_fix: {
          summary:
            'Add a 123-character description highlighting uptime monitoring and fast setup.',
          ready_to_paste_code:
            '<meta name="description" content="Monitor API latency, uptime, and error spikes in real time. Set up smart Slack alerts in under 2 minutes with CloudPulse." />',
          image_fixes: [],
        },
      },
      {
        id: 'structured_data',
        name: 'Structured Data (JSON-LD)',
        category: 'Technical SEO',
        status: 'fail',
        severity: 'high',
        impact_rank: 3,
        evidence: 'No Schema.org JSON-LD script block detected on the page.',
        why_it_matters:
          'Adding SoftwareApplication schema helps Google and AI assistants identify your product name, category, and pricing tier.',
        ai_fix: {
          summary:
            'Paste this SoftwareApplication JSON-LD block into index.html inside <head>.',
          ready_to_paste_code:
            '<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "SoftwareApplication",\n  "name": "CloudPulse",\n  "applicationCategory": "DeveloperApplication",\n  "operatingSystem": "Web",\n  "url": "https://react-saas-demo.dev/"\n}\n</script>',
          image_fixes: [],
        },
      },
      {
        id: 'image_alt_text',
        name: 'Image Alt Attributes',
        category: 'On-Page SEO',
        status: 'fail',
        severity: 'medium',
        impact_rank: 4,
        evidence: '3 of 6 rendered images are missing alt attributes.',
        why_it_matters:
          'Missing alt attributes hurt image search discovery and fail accessibility standards.',
        ai_fix: {
          summary: 'Generated descriptive alt attributes for the 3 screenshots on your landing page.',
          ready_to_paste_code:
            '<img src="/img/dashboard.png" alt="CloudPulse latency and error rate dashboard showing 99.98% uptime" />',
          image_fixes: [
            {
              image_url: 'https://react-saas-demo.dev/img/dashboard.png',
              current_alt: null,
              suggested_alt: 'CloudPulse latency and error rate dashboard showing 99.98% uptime',
              ready_to_paste_html:
                '<img src="/img/dashboard.png" alt="CloudPulse latency and error rate dashboard showing 99.98% uptime" />',
            },
          ],
        },
      },
      {
        id: 'crawlability',
        name: 'Crawlability (robots.txt & sitemap.xml)',
        category: 'Technical SEO',
        status: 'warning',
        severity: 'medium',
        impact_rank: 5,
        evidence: 'robots.txt is valid, but /sitemap.xml returned HTTP 404.',
        why_it_matters:
          'A missing sitemap slows down discovery of new landing pages and blog posts.',
        ai_fix: {
          summary: 'Generate a public/sitemap.xml file listing your core routes and submit it in Google Search Console.',
          ready_to_paste_code:
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://react-saas-demo.dev/</loc></url>\n</urlset>',
          image_fixes: [],
        },
      },
      {
        id: 'page_speed_cwv',
        name: 'Page Speed & Core Web Vitals',
        category: 'Performance',
        status: 'warning',
        severity: 'medium',
        impact_rank: 6,
        evidence: 'Mobile score: 68/100 (LCP 2.9s due to large client JS bundle).',
        why_it_matters:
          'Client-rendered React apps must download and execute JS before painting the main headline.',
        ai_fix: {
          summary: 'Split heavy chart libraries with React.lazy() so the hero renders immediately.',
          ready_to_paste_code: null,
          image_fixes: [],
        },
      },
      {
        id: 'heading_structure',
        name: 'Heading Structure (H1–H6)',
        category: 'On-Page SEO',
        status: 'pass',
        severity: 'none',
        impact_rank: 7,
        evidence: '1 clear <h1> and clean H2/H3 section structure detected after JS rendering.',
        why_it_matters: 'Logical headings guide both users and crawlers through your page.',
        ai_fix: { summary: 'No changes needed.', ready_to_paste_code: null, image_fixes: [] },
      },
      {
        id: 'broken_links',
        name: 'Broken Links & Link Profile',
        category: 'Links & Navigation',
        status: 'pass',
        severity: 'none',
        impact_rank: 8,
        evidence: 'All 24 internal and external links returned HTTP 200.',
        why_it_matters: 'Healthy links preserve user trust and crawl efficiency.',
        ai_fix: { summary: 'No changes needed.', ready_to_paste_code: null, image_fixes: [] },
      },
      {
        id: 'mobile_viewport',
        name: 'Mobile Readiness / Viewport',
        category: 'Mobile & Usability',
        status: 'pass',
        severity: 'none',
        impact_rank: 9,
        evidence: 'Valid responsive viewport meta tag detected.',
        why_it_matters: 'Ensures layout scales properly on mobile screens.',
        ai_fix: { summary: 'No changes needed.', ready_to_paste_code: null, image_fixes: [] },
      },
      {
        id: 'https_canonical',
        name: 'HTTPS, Canonical & Indexability',
        category: 'Technical SEO',
        status: 'pass',
        severity: 'none',
        impact_rank: 10,
        evidence: 'HTTPS enabled and canonical URL matches.',
        why_it_matters: 'Prevents duplicate content and secures traffic.',
        ai_fix: { summary: 'No changes needed.', ready_to_paste_code: null, image_fixes: [] },
      },
    ],
  },

  'https://unreachable-demo.test/': {
    scan_id: 'scan_err_003',
    url: 'https://unreachable-demo.test/',
    domain: 'unreachable-demo.test',
    status: 'failed',
    error: {
      code: 'SITE_UNREACHABLE',
      message: 'We could not reach unreachable-demo.test (DNS resolution timed out after 10s).',
      suggestion: 'Check that the domain spelling is correct and the server is publicly accessible.',
    },
    created_at: '2026-11-27T09:15:00Z',
    duration_ms: 10020,
    fetch_method: 'http',
    overall_score: null,
    grade_label: 'Failed',
    summary: null,
    serp_preview: null,
    performance: null,
    checks: [],
  },
};

export const MOCK_HISTORY = [
  {
    scan_id: 'scan_tdm_001',
    url: 'https://www.thedetailingmafia.com/',
    domain: 'thedetailingmafia.com',
    created_at: '2026-11-26T14:25:00Z',
    overall_score: 74,
    previous_score: 68,
    fetch_method: 'http',
    critical_count: 2,
    status: 'completed',
  },
  {
    scan_id: 'scan_react_002',
    url: 'https://react-saas-demo.dev/',
    domain: 'react-saas-demo.dev',
    created_at: '2026-11-27T09:10:00Z',
    overall_score: 62,
    previous_score: null,
    fetch_method: 'headless_browser',
    critical_count: 4,
    status: 'completed',
  },
  {
    scan_id: 'scan_tdm_000',
    url: 'https://www.thedetailingmafia.com/',
    domain: 'thedetailingmafia.com',
    created_at: '2026-11-19T11:00:00Z',
    overall_score: 68,
    previous_score: null,
    fetch_method: 'http',
    critical_count: 3,
    status: 'completed',
  },
];

export const MOCK_USER = {
  id: 'usr_karthik_01',
  name: 'Karthik',
  email: 'karthik@example.com',
  weekly_rescan_enabled: true,
};
