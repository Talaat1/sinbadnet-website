import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    orderBy,
    where,
    Timestamp,
    QueryDocumentSnapshot,
    DocumentData
} from 'firebase/firestore';
import { db } from './firebase';

import { Service, CaseStudy, Vacancy } from './types';

export type { Service, CaseStudy, Vacancy };

// Helper to sanitize Firestore timestamps for client components
function mapDoc<T>(doc: QueryDocumentSnapshot<DocumentData>): T {
    const data = doc.data();
    const sanitized = { ...data };

    // Convert Timestamps to ISO strings to be safe for React state
    if (sanitized.createdAt?.toDate) sanitized.createdAt = sanitized.createdAt.toDate().toISOString();
    if (sanitized.updatedAt?.toDate) sanitized.updatedAt = sanitized.updatedAt.toDate().toISOString();
    
    // Also check for other common timestamp fields if necessary, or recursive check
    // For now, flat check is consistent with Admin SDK usage

    return {
        id: doc.id,
        ...sanitized
    } as T;
}

// ============ SERVICES ============

export async function getServices(): Promise<Service[]> {
    try {
        const servicesCol = collection(db, 'services');
        const q = query(servicesCol, orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => mapDoc<Service>(doc));
    } catch (error) {
        console.error('Error fetching services:', error);
        return [];
    }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
    try {
        const servicesCol = collection(db, 'services');
        const q = query(servicesCol, where('slug', '==', slug));
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            console.log('No service found for slug:', slug);
            return null;
        }

        const doc = snapshot.docs[0];
        return mapDoc<Service>(doc);
    } catch (error) {
        console.error('Error fetching service:', error);
        return null;
    }
}

export async function createService(service: any): Promise<string> {
    try {
        const docRef = await addDoc(collection(db, 'services'), {
            ...service,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating service:', error);
        throw error;
    }
}

export async function updateService(id: string, service: any): Promise<void> {
    try {
        const docRef = doc(db, 'services', id);
        await updateDoc(docRef, {
            ...service,
            updatedAt: Timestamp.now()
        });
    } catch (error) {
        console.error('Error updating service:', error);
        throw error;
    }
}

export async function deleteService(id: string): Promise<void> {
    try {
        await deleteDoc(doc(db, 'services', id));
    } catch (error) {
        console.error('Error deleting service:', error);
        throw error;
    }
}

// ============ CASE STUDIES ============

export async function getCaseStudies(): Promise<CaseStudy[]> {
    try {
        const csCol = collection(db, 'caseStudies');
        const q = query(csCol, orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => mapDoc<CaseStudy>(doc));
    } catch (error) {
        console.error('Error fetching case studies:', error);
        return [];
    }
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
    try {
        const csCol = collection(db, 'caseStudies');
        const q = query(csCol, where('slug', '==', slug));
        const snapshot = await getDocs(q);

        if (snapshot.empty) return null;
        const doc = snapshot.docs[0];
        return mapDoc<CaseStudy>(doc);
    } catch (error) {
        console.error('Error fetching case study:', error);
        return null;
    }
}

export async function createCaseStudy(cs: any): Promise<string> {
    try {
        const docRef = await addDoc(collection(db, 'caseStudies'), {
            ...cs,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating case study:', error);
        throw error;
    }
}

export async function updateCaseStudy(id: string, cs: any): Promise<void> {
    try {
        const docRef = doc(db, 'caseStudies', id);
        await updateDoc(docRef, {
            ...cs,
            updatedAt: Timestamp.now()
        });
    } catch (error) {
        console.error('Error updating case study:', error);
        throw error;
    }
}

export async function deleteCaseStudy(id: string): Promise<void> {
    try {
        await deleteDoc(doc(db, 'caseStudies', id));
    } catch (error) {
        console.error('Error deleting case study:', error);
        throw error;
    }
}

// ============ VACANCIES ============

export async function getVacancies(): Promise<Vacancy[]> {
    try {
        const vacCol = collection(db, 'vacancies');
        const q = query(vacCol, orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => mapDoc<Vacancy>(doc));
    } catch (error) {
        console.error('Error fetching vacancies:', error);
        return [];
    }
}

export async function createVacancy(vacancy: any): Promise<string> {
    try {
        const docRef = await addDoc(collection(db, 'vacancies'), {
            ...vacancy,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating vacancy:', error);
        throw error;
    }
}

export async function updateVacancy(id: string, vacancy: any): Promise<void> {
    try {
        const docRef = doc(db, 'vacancies', id);
        await updateDoc(docRef, {
            ...vacancy,
            updatedAt: Timestamp.now()
        });
    } catch (error) {
        console.error('Error updating vacancy:', error);
        throw error;
    }
}

export async function deleteVacancy(id: string): Promise<void> {
    try {
        await deleteDoc(doc(db, 'vacancies', id));
    } catch (error) {
        console.error('Error deleting vacancy:', error);
        throw error;
    }
}
