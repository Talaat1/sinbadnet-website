import {spawnSync} from 'node:child_process';
import {lstatSync, realpathSync, rmSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const {loadEnvConfig} = createRequire(require.resolve('next/package.json'))('@next/env');
const out = join(root, 'out');

async function readCaseStudiesVisibility() {
    loadEnvConfig(root, false);
    const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    if (!project || !/^[a-z][a-z0-9-]+$/.test(project)) throw new Error('Invalid public Firestore project ID');
    const url = new URL('https://firestore.googleapis.com/v1/projects/' + project + '/databases/(default)/documents/settings/site-settings');
    url.searchParams.set('mask.fieldPaths', 'visibility.showNavPortfolio');
    const response = await fetch(url, {signal: AbortSignal.timeout(15000)});
    if (!response.ok) throw new Error('Cannot read Case Studies visibility (HTTP ' + response.status + '); stop the build.');
    const result = await response.json();
    const visibility = result.fields?.visibility;
    if (visibility && !visibility.mapValue) throw new Error('Invalid site visibility settings.');
    const field = visibility?.mapValue?.fields?.showNavPortfolio;
    if (!field) return true; // Legacy documents use the admin UI's default-on behavior.
    if (typeof field.booleanValue !== 'boolean') throw new Error('Invalid Case Studies visibility setting.');
    return field.booleanValue;
}

function run(script, args, env) {
    const command = spawnSync(process.execPath, [script, ...args], {cwd: root, env, stdio: 'inherit'});
    if (command.error) throw command.error;
    if (command.status !== 0) throw new Error('Static release step failed: ' + script);
}

function removeUnpublishedCaseStudies() {
    const realRoot = realpathSync(root);
    const realOut = realpathSync(out);
    if (lstatSync(out).isSymbolicLink() || realOut !== join(realRoot, 'out')) throw new Error('Unsafe static export directory.');
    for (const item of ['case-studies.html','case-studies.txt','case-studies']) {
        const target = join(realOut, item);
        const info = lstatSync(target, {throwIfNoEntry: false});
        if (!info) continue;
        if (info.isSymbolicLink() || realpathSync(target) !== target) throw new Error('Unsafe Case Studies export entry: ' + item);
        rmSync(target, {recursive: info.isDirectory()});
    }
}

export function buildStaticSite(caseStudiesPublished) {
    if (typeof caseStudiesPublished !== 'boolean') throw new Error('A boolean Case Studies visibility snapshot is required.');
    const env = {...process.env, NEXT_PUBLIC_CASE_STUDIES_PUBLISHED: String(caseStudiesPublished)};
    const mode = caseStudiesPublished ? 'visible' : 'hidden';
    console.log('Case Studies publication mode: ' + mode);
    run(require.resolve('next/dist/bin/next'), ['build'], env);
    if (!caseStudiesPublished) removeUnpublishedCaseStudies();
    run(join(root, 'scripts', 'verify-static-seo.mjs'), [out, mode], env);
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
    try { buildStaticSite(await readCaseStudiesVisibility()); }
    catch (error) { console.error(error.message); process.exitCode = 1; }
}
