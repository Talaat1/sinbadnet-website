import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Company Profile | Sinbadnet',
    description: 'Download our Company Profile.',
};

export default function CompanyProfileLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
