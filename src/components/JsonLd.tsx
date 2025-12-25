import Script from 'next/script';

interface JsonLdProps {
    data: Record<string, any>;
}

export default function JsonLd({ data }: JsonLdProps) {
    return (
        <Script
            id={`json-ld-${data['@type']?.toLowerCase() || 'default'}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    );
}

// Organization Schema for homepage
export function OrganizationJsonLd() {
    const organizationData = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Sinbadnet',
        alternateName: 'Sinbadnet Global Publishing',
        url: 'https://sinbadnet.com',
        logo: 'https://sinbadnet.com/logo.png',
        description: 'Game publishing services for the MENA region, specializing in localization, marketing, community management, and QA.',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Dubai',
            addressCountry: 'AE',
        },
        sameAs: [
            // Add social media links when available
        ],
        contactPoint: {
            '@type': 'ContactPoint',
            email: 'hello@sinbadnet.com',
            contactType: 'Business Inquiries',
            areaServed: ['AE', 'SA', 'EG', 'MA', 'KW', 'QA', 'BH', 'OM', 'LB', 'JO'],
        },
    };

    return <JsonLd data={organizationData} />;
}

// Service Schema
export function ServiceJsonLd({ name, description }: { name: string; description: string }) {
    const serviceData = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        description,
        provider: {
            '@type': 'Organization',
            name: 'Sinbadnet',
            url: 'https://sinbadnet.com',
        },
        areaServed: {
            '@type': 'Place',
            name: 'Middle East and North Africa (MENA)',
        },
    };

    return <JsonLd data={serviceData} />;
}

// Breadcrumb Schema
export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
    const breadcrumbData = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };

    return <JsonLd data={breadcrumbData} />;
}

// FAQ Schema
export function FAQJsonLd({ faqs }: { faqs: { question: string; answer: string }[] }) {
    const faqData = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    return <JsonLd data={faqData} />;
}
