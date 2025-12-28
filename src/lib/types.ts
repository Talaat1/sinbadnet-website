export interface Service {
    id?: string;
    slug: string;
    title: string;
    shortDescription: string;
    subtitle?: string;
    heroImage?: string;
    focus?: string;
    deliverables?: string[];
    process?: { title: string; desc: string }[];
    outcomes?: string[];
    icon: string;
    bullets: string[];
    createdAt?: any;
    updatedAt?: any;
}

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

export interface Vacancy {
    id?: string;
    title: string;
    department: string;
    location: string;
    type: string;
    description: string;
    requirements: string[];
    createdAt?: any;
    updatedAt?: any;
}
