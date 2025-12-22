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
        const snapshot = await getDocs(servicesCol);
        const service = snapshot.docs.find(doc => doc.data().slug === slug);
        return service ? { id: service.id, ...service.data() } as Service : null;
    } catch (error) {
        console.error('Error fetching service:', error);
        return null;
    }
}

export async function createService(service: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const servicesCol = collection(db, 'services');
    const docRef = await addDoc(servicesCol, {
        ...service,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
    });
    return docRef.id;
}

export async function updateService(id: string, service: Partial<Service>): Promise<void> {
    const serviceDoc = doc(db, 'services', id);
    await updateDoc(serviceDoc, {
        ...service,
        updatedAt: Timestamp.now()
    });
}

export async function deleteService(id: string): Promise<void> {
    const serviceDoc = doc(db, 'services', id);
    await deleteDoc(serviceDoc);
}

// ============ CASE STUDIES ============

export async function getCaseStudies(): Promise<CaseStudy[]> {
    try {
        const caseStudiesCol = collection(db, 'caseStudies');
        const q = query(caseStudiesCol, orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CaseStudy));
    } catch (error) {
        console.error('Error fetching case studies:', error);
        return [];
    }
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
    try {
        const caseStudiesCol = collection(db, 'caseStudies');
        const snapshot = await getDocs(caseStudiesCol);
        const caseStudy = snapshot.docs.find(doc => doc.data().slug === slug);
        return caseStudy ? { id: caseStudy.id, ...caseStudy.data() } as CaseStudy : null;
    } catch (error) {
        console.error('Error fetching case study:', error);
        return null;
    }
}

export async function createCaseStudy(caseStudy: Omit<CaseStudy, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const caseStudiesCol = collection(db, 'caseStudies');
    const docRef = await addDoc(caseStudiesCol, {
        ...caseStudy,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
    });
    return docRef.id;
}

export async function updateCaseStudy(id: string, caseStudy: Partial<CaseStudy>): Promise<void> {
    const caseStudyDoc = doc(db, 'caseStudies', id);
    await updateDoc(caseStudyDoc, {
        ...caseStudy,
        updatedAt: Timestamp.now()
    });
}

export async function deleteCaseStudy(id: string): Promise<void> {
    const caseStudyDoc = doc(db, 'caseStudies', id);
    await deleteDoc(caseStudyDoc);
}
