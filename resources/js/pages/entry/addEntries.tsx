import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import AppLayout from "@/layouts/app-layout";
import entry from "@/routes/entry";
import { BreadcrumbItem } from "@/types";
import { Head } from "@inertiajs/react";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'My Entries',
        href: entry.myEntries().url,
    },
    {
        title: 'Add Entry',
        href: entry.myEntries().url,
    },
];

export default function addEntries() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Entries" />
            <main className='w-full p-4'>
                <form>
                    <Card>
                        <CardContent>
                            <CardHeader className="text-center font-bold">Journal</CardHeader>
                            <CardDescription>Fill up the form below to add an entry.</CardDescription>
                            <Separator />
                            <form className="mt-4 space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" />
                                <div className="flex gap-2">
                                    <div>
                                        <Label>Tag</Label>
                                        <Select>
                                            <SelectTrigger className="w-fit">
                                                <SelectValue placeholder="SELECT TAG" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="light">💼 Work</SelectItem>
                                                <SelectItem value="dark">👤 Personal</SelectItem>
                                                <SelectItem value="system">📖 Goals</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label>Mood</Label>
                                        <Select>
                                            <SelectTrigger className="w-fit">
                                                <SelectValue placeholder="SELECT MOOD" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="light">☺️ Happy</SelectItem>
                                                <SelectItem value="dark">😇 Blessed</SelectItem>
                                                <SelectItem value="system">😍 In Love</SelectItem>
                                                <SelectItem value="system">😂 Laugh</SelectItem>
                                                <SelectItem value="system">😭 Cry</SelectItem>
                                                <SelectItem value="system">😤 Angry</SelectItem>
                                                <SelectItem value="system">🤡 Clown</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <Label htmlFor="content">Content</Label>
                                <Textarea id="content" />
                            </form>
                        </CardContent>
                    </Card>
                </form>
            </main>
        </AppLayout>
    )
}
