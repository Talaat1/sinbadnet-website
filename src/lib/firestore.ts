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
    Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

// Service Type
export interface Service {
    id?: string;
    slug: string;
    title: string;
    shortDescription: string;
    subtitle?: string;
    focus?: string;
    deliverables?: string[];
    process?: { title: string; desc: string }[];
    outcomes?: string[];
    icon: string;
    bullets: string[];
    createdAt?: any;
    updatedAt?: any;
}

// Case Study Type
export interface CaseStudy {
    id?: string;
    slug: string;
    title: string;
    category: string;
    challenge: string;
    role: string;
    outcome: string;
    image: string;
    createdAt?: any;
    updatedAt?: any;
}

// ============ SERVICES ============

export async function getServices(): Promise<Service[]> {
    try {
        const servicesCol = collection(db, 'services');
        const q = query(servicesCol, orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service));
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
        return { id: doc.id, ...doc.data() } as Service;
    } catch (error) {
        console.error('Error fetching service:', error);
        return null;
    }
}

export async function createService(service: any): Promise<string> { return '1'; }

export async function updateService(id: string, service: any): Promise<void> { }

export async function deleteService(id: string): Promise<void> { }

// ============ CASE STUDIES ============

export async function getCaseStudies(): Promise<CaseStudy[]> { return []; }

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> { return null; }

export async function createCaseStudy(cs: any): Promise<string> { return '1'; }

export async function updateCaseStudy(id: string, cs: any): Promise<void> { }

export async function deleteCaseStudy(id: string): Promise<void> { }
