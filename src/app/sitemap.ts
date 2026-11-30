import { caseStudiesPublished } from '@/lib/caseStudiesVisibility';
import { MetadataRoute } from 'next';
import { getBuildServices, getBuildCaseStudies } from '@/lib/publicStaticContent';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // Match the public Cafe24 origin and its directory redirects.
    const baseUrl = 'https://sinbadnet.com';

    // Static pages (always available)
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/services/`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/case-studies/`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/careers`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.6,
        },
        {
            url: `${baseUrl}/privacy-policy`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/terms-of-service`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
    ];

    const [services, caseStudies] = await Promise.all([
        getBuildServices(),
        caseStudiesPublished ? getBuildCaseStudies() : Promise.resolve([])
    ]);

    // Dynamic service pages
    const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
        url: `${baseUrl}/services/${encodeURIComponent(service.slug)}`,
        lastModified: new Date(), // Client SDK returns string dates usually, might need parsing if strict
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    // Dynamic case study pages
    const caseStudyPages: MetadataRoute.Sitemap = caseStudies.map((study) => ({
        url: `${baseUrl}/case-studies/${encodeURIComponent(study.slug)}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
    }));

    return [...staticPages.filter((page) => caseStudiesPublished || !page.url.endsWith('/case-studies/')), ...servicePages, ...caseStudyPages];
}
