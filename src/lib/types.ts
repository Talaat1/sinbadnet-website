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
