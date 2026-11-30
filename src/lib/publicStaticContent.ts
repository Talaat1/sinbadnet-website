import { get } from 'node:https';
import type { CaseStudy, Service } from './types';

type Field = {
    stringValue?: string; timestampValue?: string; integerValue?: string;
    doubleValue?: number; booleanValue?: boolean; nullValue?: null;
    arrayValue?: { values?: Field[] }; mapValue?: { fields?: Record<string, Field> };
};
type PublicDoc = { fields?: Record<string, Field> };
type PublicList = { documents?: PublicDoc[]; nextPageToken?: string };

// Server-only static generation. These public reads still go through Firestore
// Rules; no service account, admin credentials or browser SDK session is used.
function documentUrl(path: string): URL {
    const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    if (!project || !/^[a-z][a-z0-9-]+$/.test(project)) throw new Error('Invalid public Firestore project ID');
    return new URL('https://firestore.googleapis.com/v1/projects/' + project + '/databases/(default)/documents/' + path);
}

function readJson<T>(url: URL): Promise<T> {
    return new Promise((resolve, reject) => {
        const req = get(url, { signal: AbortSignal.timeout(15000) }, res => {
            if (res.statusCode !== 200) {
                res.resume();
                reject(new Error('Public Firestore read failed for ' + url.pathname.split('/documents/')[1] + ' (HTTP ' + res.statusCode + ')'));
                return;
            }
            res.setEncoding('utf8');
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('error', reject);
            res.on('end', () => {
                try { resolve(JSON.parse(body) as T); }
                catch { reject(new Error('Invalid public Firestore JSON response')); }
            });
        });
        req.on('error', reject);
    });
}

function decode(v: Field): unknown {
    if ('stringValue' in v) return v.stringValue;
    if ('timestampValue' in v) return v.timestampValue;
    if ('integerValue' in v) return Number(v.integerValue);
    if ('doubleValue' in v) return v.doubleValue;
    if ('booleanValue' in v) return v.booleanValue;
    if ('nullValue' in v) return null;
    if ('arrayValue' in v) return (v.arrayValue?.values || []).map(decode);
    if ('mapValue' in v) return record(v.mapValue?.fields);
    throw new Error('Unsupported Firestore value in public build content');
}

function record(fields: Record<string, Field> = {}) {
    return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decode(v)]));
}

async function list<T extends { slug: string; title: string }>(collection: 'services' | 'caseStudies', fields: string[]): Promise<T[]> {
    const url = documentUrl(collection);
    url.searchParams.set('pageSize', '100');
    for (const field of fields) url.searchParams.append('mask.fieldPaths', field);
    const all: T[] = [];
    const seen = new Set<string>();
    const tokens = new Set<string>();
    for (;;) {
        const page = await readJson<PublicList>(url);
        for (const doc of page.documents || []) {
            const value = record(doc.fields);
            if (typeof value.slug !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(value.slug)
                || typeof value.title !== 'string' || !value.title.trim() || seen.has(value.slug)) {
                throw new Error('Invalid or duplicate slug/title in build collection ' + collection);
            }
            seen.add(value.slug);
            all.push(value as T);
        }
        if (!page.nextPageToken) break;
        if (tokens.has(page.nextPageToken)) throw new Error('Repeated Firestore page token for ' + collection);
        tokens.add(page.nextPageToken);
        url.searchParams.set('pageToken', page.nextPageToken);
    }
    if (!all.length) throw new Error('No usable public content in ' + collection + '; stop the export rather than ship missing pages');
    return all.sort((a, b) => a.slug.localeCompare(b.slug));
}

let services: Promise<Service[]> | undefined;
let studies: Promise<CaseStudy[]> | undefined;
const shared = ['slug', 'title', 'shortDescription', 'subtitle', 'heroImage'];
export function getBuildServices() {
    return services ??= list<Service>('services', [...shared, 'focus', 'deliverables', 'process', 'outcomes', 'icon', 'bullets']);
}
export function getBuildCaseStudies() {
    return studies ??= list<CaseStudy>('caseStudies', [...shared, 'category', 'challenge', 'role', 'outcome', 'image', 'overview', 'solution', 'tags', 'gallery', 'results', 'client', 'services', 'year']);
}

const settingsFields = ['servicesHeroImage', 'caseStudiesHeroImage', 'servicesCtaTitle', 'servicesCtaSubtitle', 'servicesCtaBtnText', 'caseStudiesCtaTitle', 'caseStudiesCtaSubtitle', 'caseStudiesCtaBtnText'] as const;
type BuildSettings = Partial<Record<typeof settingsFields[number], string>>;
let publicSettings: Promise<BuildSettings> | undefined;
export function getBuildDetailSettings() {
    return publicSettings ??= (async () => {
        const url = documentUrl('settings/site-settings');
        for (const field of settingsFields) url.searchParams.append('mask.fieldPaths', field);
        const values = record((await readJson<PublicDoc>(url)).fields);
        return Object.fromEntries(settingsFields.filter(k => typeof values[k] === 'string').map(k => [k, values[k]])) as BuildSettings;
    })();
}
