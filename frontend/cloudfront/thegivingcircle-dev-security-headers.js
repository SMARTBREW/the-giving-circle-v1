/**
 * CloudFront Function (viewer-response) - staging only.
 * Same security headers as production, plus X-Robots-Tag so Google
 * cannot index dev.thegivingcircle.in even if a page forgets noindex.
 * Do not attach this function to the production distribution.
 */
function handler(event) {
  var response = event.response;
  var headers = response.headers;

  headers['strict-transport-security'] = {
    value: 'max-age=63072000; includeSubdomains; preload',
  };
  headers['x-content-type-options'] = { value: 'nosniff' };
  headers['x-frame-options'] = { value: 'DENY' };
  headers['referrer-policy'] = { value: 'strict-origin-when-cross-origin' };
  headers['x-xss-protection'] = { value: '1; mode=block' };
  headers['permissions-policy'] = {
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  };
  headers['content-security-policy'] = {
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://res.cloudinary.com https:; media-src 'self' blob: https://res.cloudinary.com; connect-src 'self' https://api.thegivingcircle.in https://vitals.vercel-insights.com https://va.vercel-scripts.com https://res.cloudinary.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://www.googletagmanager.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests",
  };
  headers['x-robots-tag'] = {
    value: 'noindex, nofollow, noarchive, nosnippet, noimageindex',
  };

  return response;
}
