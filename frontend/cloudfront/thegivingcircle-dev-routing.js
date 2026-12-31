/**
 * CloudFront Function (viewer-request) - SEO 301 redirects for S3 static hosting.
 * Attach to the staging distribution for dev.thegivingcircle.in on viewer-request.
 * Password gate is injected at publish time from .staging-auth.env (never commit the secret).
 */
var CANONICAL_HOST = 'dev.thegivingcircle.in';
var BASE = 'https://' + CANONICAL_HOST;
var EXPECTED_AUTH = 'Basic __STAGING_BASIC_AUTH__';

function unauthorized() {
  return {
    statusCode: 401,
    statusDescription: 'Unauthorized',
    headers: {
      'www-authenticate': { value: 'Basic realm="The Giving Circle staging"' },
      'cache-control': { value: 'no-store' },
      'x-robots-tag': { value: 'noindex, nofollow, noarchive' },
    },
  };
}

function handler(event) {
  var request = event.request;
  var authHeader = request.headers.authorization;
  if (!authHeader || authHeader.value !== EXPECTED_AUTH) {
    return unauthorized();
  }
  var uri = request.uri;
  var qs = request.querystring;
  var host = request.headers.host && request.headers.host.value
    ? request.headers.host.value
    : CANONICAL_HOST;

  function querySuffix() {
    var parts = [];
    for (var key in qs) {
      if (qs[key] && qs[key].value !== undefined) {
        parts.push(qs[key].value === '' ? key : key + '=' + qs[key].value);
      }
    }
    return parts.length ? '?' + parts.join('&') : '';
  }

  // Page URLs are canonical with a trailing slash. Files (.html, .txt, images) are not.
  function withSlash(path) {
    if (!path || path === '/') return '/';
    if (path === '/icon' || path === '/apple-icon') return path;
    var last = path.substring(path.lastIndexOf('/') + 1);
    if (last.indexOf('.') !== -1) return path;
    if (path.charAt(path.length - 1) === '/') return path;
    return path + '/';
  }

  function redirect(path, keepQuery) {
    var target = withSlash(path);
    if (keepQuery !== false) target += querySuffix();
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        location: { value: BASE + target },
        // Do not long-cache redirects — a bad 301 (e.g. soft-nav .txt → /ngos)
        // sticks in browsers for an hour+ and breaks Link clicks.
        'cache-control': { value: 'private, max-age=0, must-revalidate' },
      },
    };
  }

  // Only this staging host is canonical, with the same slash and legacy rules.
  function canonicalPass() {
    if (host === CANONICAL_HOST) return request;
    return redirect(uri);
  }

  // Strip trailing slash for matching (except root)
  var path = uri;
  if (path.length > 1 && path.charAt(path.length - 1) === '/') {
    path = path.slice(0, -1);
  }

  function gone() {
    return {
      statusCode: 410,
      statusDescription: 'Gone',
      headers: {
        'cache-control': { value: 'private, max-age=0, must-revalidate' },
      },
    };
  }

  if (
    path === '/&' ||
    path === '/$' ||
    path === '/animal-welfare' ||
    path.indexOf('/animal-welfare/') === 0 ||
    path === '/animal-emergency' ||
    path === '/animal-emergency.html' ||
    path === '/india-philanthropy-report-2026' ||
    path === '/how-to-accept-donations-online-indian-ngo' ||
    path === '/about-champion' ||
    path === '/ngo-registration-verification-guide-india-2026'
  ) {
    if (path === '/&' || path === '/$') return redirect('/');
    return gone();
  }

  if (path === '/causes/bricks-by-bricks') {
    return redirect('/causes/brick-by-brick/');
  }

  if (path.indexOf('/become-a-cause-champion-') === 0) {
    return redirect('/become-a-cause-champion/');
  }
  if (path.indexOf('/champion/apply-') === 0) {
    return redirect('/champion/apply/');
  }
  if (path.indexOf('/volunteer-') === 0) {
    return redirect('/volunteer/');
  }
  if (path.indexOf('/partner-') === 0) {
    return redirect('/partner/');
  }
  if (path.indexOf('/causes-') === 0) {
    return redirect('/causes/');
  }

  // /local-seo/{slug} → canonical city page
  function localSeoTarget(path) {
    if (path.indexOf('/local-seo/') !== 0) return null;
    var slug = path.slice('/local-seo/'.length);
    var variantPrefixes = [
      'top-ngo-in-',
      'verified-ngo-in-',
      'trusted-ngo-in-',
      'leading-ngo-in-',
    ];
    for (var v = 0; v < variantPrefixes.length; v++) {
      if (slug.indexOf(variantPrefixes[v]) === 0) {
        return '/ngos/best-ngo-in-' + slug.slice(variantPrefixes[v].length) + '/';
      }
    }
    if (slug === 'ngo-in-noida') return '/ngos/best-ngo-in-noida/';
    if (slug === 'ngo-in-gurugram') return '/ngos/best-ngo-in-gurugram/';
    if (slug.indexOf('best-ngo-in-') === 0) return '/ngos/' + slug + '/';
    return '/ngos/';
  }

  function resolveNgoSlug(slug) {
    // Real App Router city pages (do not redirect these)
    if (
      slug === 'best-ngo-in-delhi' ||
      slug === 'best-ngo-in-gurugram' ||
      slug === 'best-ngo-in-noida' ||
      slug === 'best-ngo-in-faridabad' ||
      slug === 'top-ngo-in-gurugram' ||
      slug === 'verified-ngo-in-delhi'
    ) {
      return slug;
    }
    var variantPrefixes = [
      'top-ngo-in-',
      'verified-ngo-in-',
      'trusted-ngo-in-',
      'leading-ngo-in-',
    ];
    for (var i = 0; i < variantPrefixes.length; i++) {
      if (slug.indexOf(variantPrefixes[i]) === 0) {
        return 'best-ngo-in-' + slug.slice(variantPrefixes[i].length);
      }
    }
    if (slug === 'ngo-in-noida') return 'best-ngo-in-noida';
    if (slug === 'ngo-in-gurugram') return 'best-ngo-in-gurugram';
    return '';
  }

  var rules = {
    // Current site routes (legacy → new)
    '/live-causes': '/causes/',
    '/champion': '/become-a-cause-champion/',
    '/stories': '/impact-stories/',
    '/impact-stories-details': '/impact-stories/',
    '/what-is-a-giving-circle': '/about/',
    '/giving-circle': '/about/',
    '/the-giving-circle': '/about/',
    // Google Search Console 404s - Volunteer
    '/volunteer-opportunities-delhi': '/volunteer/',
    '/how-to-volunteer-india': '/volunteer/',
    // Google Search Console 404s - NGO Listings
    '/top-verified-ngos-india-2026': '/ngos/',
    '/top-verified-ngos-india': '/ngos/',
    '/ngo-list': '/ngos/',
    '/verified-ngos-in-delhi': '/ngos/best-ngo-in-delhi/',
    '/top-ngos-in-delhi-2026': '/ngos/best-ngo-in-delhi/',
    // Google Search Console 404s - Cause Details
    '/pawsitive-protectors-cause-details': '/causes/pawsitive-protectors/',
    '/bricks-by-bricks-cause-details': '/causes/brick-by-brick/',
    '/bowls-of-hope-cause-details': '/causes/bowls-of-hope/',
    '/flood-animal-rescue-cause-details': '/causes/',
    '/flood-relief-cause-details': '/causes/',
    // Google Search Console 404s - Other
    '/ngo-partner': '/partner/',
    '/onboarding': '/become-a-cause-champion/',
    '/impact-stories/wings-of-hope': '/impact-stories/',
    '/ngo-for-women-empowerment': '/causes/wings-of-hope/',
    '/csr-projects-in-india': '/causes/',
    // Legacy SEO / old SPA paths
    '/local-seo': '/ngos/',
    '/khushi-ngo-detail': '/causes/wings-of-hope/',
    '/khushi-cause-details': '/causes/wings-of-hope/',
    '/jwp-cause-details': '/causes/wings-of-hope/',
    '/donate-for-education-india': '/causes/wings-of-hope/',
    '/pehli-class-cause-details': '/causes/pehli-class/',
    '/nonprofit-organizations': '/causes/',
    '/ngo-detail/1': '/causes/wings-of-hope/',
    '/ngo-detail/2': '/causes/pawsitive-protectors/',
    '/ngo-detail/3': '/causes/wings-of-hope/',
    '/ngo/animalcare-india': '/causes/pawsitive-protectors/',
    '/animalcare-ngo-detail': '/causes/pawsitive-protectors/',
    // Muted cause detail pages (content kept in repo; unmute via MUTED_CAUSE_IDS)
    '/causes/flood-animal-rescue': '/causes/',
    '/ngo-in-noida': '/ngos/best-ngo-in-noida/',
    '/ngo-in-gurugram': '/ngos/best-ngo-in-gurugram/',
    '/ngos/ngo-in-noida': '/ngos/best-ngo-in-noida/',
    '/ngos/ngo-in-gurugram': '/ngos/best-ngo-in-gurugram/',
    '/ngos/top-ngo-in-delhi': '/ngos/best-ngo-in-delhi/',
    '/ngos/trusted-ngo-in-delhi': '/ngos/best-ngo-in-delhi/',
    '/ngos/leading-ngo-in-delhi': '/ngos/best-ngo-in-delhi/',
    // top-ngo-in-gurugram + verified-ngo-in-delhi are real App Router pages
    '/ngos/verified-ngo-in-gurugram': '/ngos/best-ngo-in-gurugram/',
    '/ngos/trusted-ngo-in-gurugram': '/ngos/best-ngo-in-gurugram/',
    '/ngos/leading-ngo-in-gurugram': '/ngos/best-ngo-in-gurugram/',
    '/ngos/top-ngo-in-noida': '/ngos/best-ngo-in-noida/',
    '/ngos/verified-ngo-in-noida': '/ngos/best-ngo-in-noida/',
    '/ngos/trusted-ngo-in-noida': '/ngos/best-ngo-in-noida/',
    '/ngos/leading-ngo-in-noida': '/ngos/best-ngo-in-noida/',
    '/ngos/top-ngo-in-faridabad': '/ngos/best-ngo-in-faridabad/',
    '/ngos/verified-ngo-in-faridabad': '/ngos/best-ngo-in-faridabad/',
    '/ngos/trusted-ngo-in-faridabad': '/ngos/best-ngo-in-faridabad/',
    '/ngos/leading-ngo-in-faridabad': '/ngos/best-ngo-in-faridabad/',
  };

  if (rules[path]) {
    return redirect(rules[path]);
  }

  var localTarget = localSeoTarget(path);
  if (localTarget) {
    return redirect(localTarget);
  }

  if (path.indexOf('/ngo/') === 0 && path.toLowerCase().indexOf('jwp') !== -1) {
    return redirect('/causes/wings-of-hope/');
  }

  if (path.indexOf('/ngo-detail/') === 0) {
    return redirect('/causes/');
  }

  if (path.indexOf('/ngos/') === 0 && path !== '/ngos') {
    var ngoRest = path.slice('/ngos/'.length);
    // Next.js soft nav fetches /ngos/<slug>.txt and /ngos/<slug>/index.txt —
    // never redirect those or client-side Link clicks stay stuck on /ngos.
    if (ngoRest.indexOf('.') === -1) {
      var resolvedSlug = resolveNgoSlug(ngoRest);
      if (resolvedSlug && resolvedSlug !== ngoRest) {
        return redirect('/ngos/' + resolvedSlug + '/');
      }
      if (!resolvedSlug) {
        return redirect('/ngos/');
      }
    }
  }

  // Block schema placeholder crawl (legacy SearchAction URL)
  if (path === '/causes' && qs.search && qs.search.value === '{search_term_string}') {
    return redirect('/causes/', false);
  }

  // Pretty-URL rewrite for static (SSG) hosting on an S3 REST origin:
  // extensionless "page" requests -> the pre-rendered .../index.html object.
  // Skip known extensionless assets (Next /icon route, etc.).
  var ASSET_EXACT = {
    '/icon': true,
    '/icon.png': true,
    '/apple-icon': true,
    '/apple-icon.png': true,
    '/favicon.ico': true,
  };
  if (ASSET_EXACT[path] || ASSET_EXACT[uri]) {
    return canonicalPass();
  }

  var lastSlash = uri.lastIndexOf('/');
  var lastSegment = uri.substring(lastSlash + 1);
  if (lastSegment.indexOf('.') === -1) {
    // Canonical page URL is the trailing-slash form. Files and soft-nav .txt stay put.
    if (uri.length > 1 && uri.charAt(uri.length - 1) !== '/') {
      return redirect(uri);
    }
    request.uri = uri + 'index.html';
  }

  return canonicalPass();
}
