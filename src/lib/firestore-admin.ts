import { adminDb } from './admin';
import { Service, CaseStudy, Vacancy } from './types';

// Helper to sanitize Firestore timestamps for generic objects
function mapDoc<T>(doc: any): T {
    const data = doc.data();
    // Convert Firestore Timestamp to Date or serializable format if needed
    // Next.js RSC can serialize simple objects. Firestore Timestamps might need conversion.
    // For now, passing as-is, assuming client component handles it or its serializable enough.
    // Actually, Next.js warns about class instances.
    const sanitized = { ...data };

    // Convert Timestamps to ISO strings to be safe for RSC -> Client boundary
    if (sanitized.createdAt?.toDate) sanitized.createdAt = sanitized.createdAt.toDate().toISOString();
    if (sanitized.updatedAt?.toDate) sanitized.updatedAt = sanitized.updatedAt.toDate().toISOString();

    return {
        id: doc.id,
        ...sanitized
    } as T;
}

// ============ SERVICES ============

export async function getServices(): Promise<Service[]> {
    try {
        const snapshot = await adminDb.collection('services')
            .orderBy('createdAt', 'desc')
            .get();
        return snapshot.docs.map(doc => mapDoc<Service>(doc));
    } catch (error) {
        console.error('Admin: Error fetching services:', error);
        return [];
    }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
    try {
        // Fetch all services first (robustness over efficiency for small dataset)
        // This avoids potential issues with specific 'where' queries if indices are missing
        // and allows for case-insensitive matching.
        const services = await getServices();

        // Find exact match first, then case-insensitive
        const match = services.find(s => s.slug === slug) ||
            services.find(s => s.slug.toLowerCase() === slug.toLowerCase());

        if (!match) {
            console.warn(`[getServiceBySlug] Service not found for slug: ${slug}`);
            return null;
        }

        return match;
    } catch (error) {
        console.error('Admin: Error fetching service by slug:', error);
        return null; // Return null to trigger notFound()
    }
}

// ============ CASE STUDIES ============

export async function getCaseStudies(): Promise<CaseStudy[]> {
    try {
        const snapshot = await adminDb.collection('caseStudies')
            .orderBy('createdAt', 'desc')
            .get();
        return snapshot.docs.map(doc => mapDoc<CaseStudy>(doc));
    } catch (error) {
        console.error('Admin: Error fetching case studies:', error);
        return [];
    }
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
    try {
        const snapshot = await adminDb.collection('caseStudies')
            .where('slug', '==', slug)
            .limit(1)
            .get();

        if (snapshot.empty) return null;
        return mapDoc<CaseStudy>(snapshot.docs[0]);
    } catch (error) {
        console.error('Admin: Error fetching case study by slug:', error);
        return null;
    }
}
// ============ VACANCIES ============

export async function getVacancies(): Promise<Vacancy[]> {
    try {
        const snapshot = await adminDb.collection('vacancies')
            .orderBy('createdAt', 'desc')
            .get();
        return snapshot.docs.map(doc => mapDoc<Vacancy>(doc));
    } catch (error) {
        console.error('Admin: Error fetching vacancies:', error);
        return [];
    }
}
