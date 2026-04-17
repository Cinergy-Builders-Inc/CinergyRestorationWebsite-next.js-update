
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async rewrites() {
    return [
  {
    "source": "/about-tpa.html",
    "destination": "/about-tpa"
  },
  {
    "source": "/about.html",
    "destination": "/about"
  },
  {
    "source": "/areas-served.html",
    "destination": "/areas-served"
  },
  {
    "source": "/biohazard-cleanup.html",
    "destination": "/biohazard-cleanup"
  },
  {
    "source": "/board-up.html",
    "destination": "/board-up"
  },
  {
    "source": "/catastrophic-response.html",
    "destination": "/catastrophic-response"
  },
  {
    "source": "/completed-work.html",
    "destination": "/completed-work"
  },
  {
    "source": "/construction.html",
    "destination": "/construction"
  },
  {
    "source": "/contact.html",
    "destination": "/contact"
  },
  {
    "source": "/estimates.html",
    "destination": "/estimates"
  },
  {
    "source": "/fire-damage-plantation.html",
    "destination": "/fire-damage-plantation"
  },
  {
    "source": "/fire-damage.html",
    "destination": "/fire-damage"
  },
  {
    "source": "/fort-lauderdale-water-damage.html",
    "destination": "/fort-lauderdale-water-damage"
  },
  {
    "source": "/index.html",
    "destination": "/"
  },
  {
    "source": "/mold-remediation-sunrise.html",
    "destination": "/mold-remediation-sunrise"
  },
  {
    "source": "/mold-remediation.html",
    "destination": "/mold-remediation"
  },
  {
    "source": "/packout-services.html",
    "destination": "/packout-services"
  },
  {
    "source": "/reconstruction.html",
    "destination": "/reconstruction"
  },
  {
    "source": "/roof-tarp.html",
    "destination": "/roof-tarp"
  },
  {
    "source": "/services.html",
    "destination": "/services"
  },
  {
    "source": "/water-damage-fort-lauderdale.html",
    "destination": "/water-damage-fort-lauderdale"
  },
  {
    "source": "/water-damage.html",
    "destination": "/water-damage"
  }
];
  },
};

export default nextConfig;
