import { adminDb } from './admin';
import { Service, CaseStudy } from './firestore';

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
        const snapshot = await adminDb.collection('services')
            .where('slug', '==', slug)
            .limit(1)
            .get();

        if (snapshot.empty) return null;
        return mapDoc<Service>(snapshot.docs[0]);
    } catch (error) {
        console.error('Admin: Error fetching service by slug:', error);
        return null;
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
