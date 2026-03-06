import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/config";


export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    { url: BASE_URL, 
      priority: 1, 
    },
    { url: `${BASE_URL}/ai-agents`, 
      priority: 0.9, 
    },
    { url: `${BASE_URL}/ai-bookkeeping`, 
      priority: 0.9, 
    },
    { url: `${BASE_URL}/about-us`, 
      priority: 0.8, 
    },
    { url: `${BASE_URL}/pricing`, 
      priority: 0.9, 
    },
    { url: `${BASE_URL}/fractional-cfo-services`, 
      priority: 0.8, 
    },
    { url: `${BASE_URL}/payroll-services`, 
      priority: 0.8, 
    },
    { url: `${BASE_URL}/bookkeeping-services`, 
      priority: 0.8, 
    },
    { url: `${BASE_URL}/tax-preparation-services`, 
      priority: 0.8, 
    },
    { url: `${BASE_URL}/privacy-policy`, 
      priority: 0.5, 
    },
  ];

  return routes;
}
