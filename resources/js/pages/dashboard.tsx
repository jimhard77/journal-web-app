import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
// import { dashboard } from '@/routes';
import { journalEntries, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Clock } from 'lucide-react';
import React from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ journalEntries }: journalEntries) {
    const { auth } = usePage().props;
    const Cards = [
        {
            label: "Total Entries",
            value: 0,
        },
        {
            label: "Writing Streak",
            value: 0,
        },
        {
            label: "Mood Trend",
            value: "🙂",
        },
        {
            label: "Top Tag",
            value: "🙂",
        }
    ]

    const tags = Array.from({ length: 0 }).map(
        (_, i, a) => `v1.2.0-beta.${a.length - i}`
    )

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <main className='w-full p-4'>
                <div className='pt-4'>
                    <h1 className='text-2xl font-bold mt-2'>Welcome back, {auth.user.name.toUpperCase()} 👋</h1>
                    <Label className='text-gray-500'>Sample </Label>
                </div>
                <div className='grid grid-cols-4 gap-2 py-8'>
                    {Cards.map((card) => (
                        <Card key={card.label} className='h-full py-2 px-4'>
                            <h1>{card.value}</h1>
                            <Label className='text-gray-500'>{card.label}</Label>
                        </Card>
                    ))}
                </div>
                <div>
                    <h1 className='font-bold'>Recent Entries</h1>
                    <ScrollArea className={tags.length <= 0 ? "h-24 w-full rounded-md border" : "h-60 w-full rounded-md border"}>
                        <div className="p-4">
                            <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
                            {tags.length <= 0
                                ?
                                <p className='text-center text-gray-500'>No Entry yet.</p>
                                :
                                tags.map((tag) => (
                                    <React.Fragment key={tag}>
                                        <div className="text-sm flex gap-2"><Clock />{tag}</div>
                                        <Separator className="my-2" />
                                    </React.Fragment>
                                ))
                            }
                        </div>
                    </ScrollArea>
                </div>
            </main>
        </AppLayout>
    );
}
