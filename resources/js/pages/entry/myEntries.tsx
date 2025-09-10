import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head, Link } from "@inertiajs/react";
import { Plus, Search } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { useState } from "react";
import entry, { addEntries } from "@/routes/entry";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'My Entries',
        href: entry.myEntries().url,
    },
];

export default function myEntries() {
    const [openDialog, setOpenDialog] = useState(false);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Entries" />
            <main className='w-full p-4'>
                <div className='flex gap-2 px-8'>
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <Input
                            placeholder="Search entries..."
                            className="pl-9" // add padding so text doesn't overlap icon
                        />
                    </div>
                    <Link href={addEntries()}>
                        <Button><Plus /> New Entry</Button>
                    </Link>
                </div>

                {/* <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Are you absolutely sure?</DialogTitle>
                            <DialogDescription>
                                This action cannot be undone. This will permanently delete your account
                                and remove your data from our servers.
                            </DialogDescription>
                        </DialogHeader>
                    </DialogContent>
                </Dialog> */}
            </main>
        </AppLayout>
    )
}
