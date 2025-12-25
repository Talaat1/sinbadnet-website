import { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // Use production domain or Vercel URL
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sinbadnet.com';

    // Static pages (always available)
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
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
            url: `${baseUrl}/services`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/case-studies`,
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

    try {
        // Try to fetch dynamic content from Firebase
        const { getServices, getCaseStudies } = await import('@/lib/firestore-admin');
        const [services, caseStudies] = await Promise.all([
            getServices(),
            getCaseStudies()
        ]);

        // Dynamic service pages
        const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
            url: `${baseUrl}/services/${service.slug}`,
            lastModified: service.updatedAt?.toDate() || new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        }));

        // Dynamic case study pages
        const caseStudyPages: MetadataRoute.Sitemap = caseStudies.map((study) => ({
            url: `${baseUrl}/case-studies/${study.slug}`,
            lastModified: study.updatedAt?.toDate() || new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        }));

        return [...staticPages, ...servicePages, ...caseStudyPages];
    } catch (error) {
        // If Firebase fails, return just the static pages
        console.error('Error fetching dynamic sitemap data:', error);
        return staticPages;
    }
}
