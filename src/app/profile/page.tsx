
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import SimpleHeader from '@/components/simple-header';
import { ChevronRight, Heart, Pencil, Settings, Star, User, LogOut } from 'lucide-react';
import Link from 'next/link';

const ProfileLink = ({ href, icon: Icon, label, onClick }: { href?: string, icon: React.ElementType, label: string, onClick?: () => void }) => {
    const content = (
         <div className="flex items-center p-4 hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
            <Icon className="h-6 w-6 mr-4 text-primary" />
            <span className="flex-grow text-lg font-medium">{label}</span>
            <ChevronRight className="h-6 w-6 text-muted-foreground" />
        </div>
    );

    if (href) {
        return <Link href={href}>{content}</Link>;
    }
    return <div onClick={onClick}>{content}</div>;
}


export default function ProfilePage() {
    const router = useRouter();
    const { isAuthenticated, user, login, logout } = useAuth();
    
    useEffect(() => {
        if (!isAuthenticated) {
            // Automatically log in the mock user if not authenticated
            try {
                login('alex.doe@example.com', 'password123');
            } catch (error) {
                // If login fails for some reason, redirect to login page as a fallback
                console.error("Auto-login failed:", error);
                router.replace('/login');
            }
        }
    }, [isAuthenticated, login, router]);
    
    const handleLogout = () => {
        logout();
        router.push('/login');
    }

    if (!user) {
        // This will be briefly visible while auto-logging in or redirecting
        return (
             <>
                <SimpleHeader title="Profile" />
                <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
                    <p>Loading...</p>
                </div>
            </>
        )
    }

    const mockStats = {
        reviews: 12,
        wishlist: 5,
    }

    return (
        <>
            <SimpleHeader title="Profile" />
            <div className="px-4 py-8 md:py-12 flex flex-col items-center">
                <div className="w-full max-w-2xl">
                    <section className="flex flex-col items-center text-center mb-8">
                        <Avatar className="w-24 h-24 mb-4">
                            <AvatarImage src={user.avatarUrl} alt={user.username} />
                            <AvatarFallback>{user.username.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <h1 className="text-3xl font-bold">{user.username}</h1>
                        <p className="text-muted-foreground">{user.email}</p>
                    </section>

                    <Card className="mb-8">
                        <CardContent className="p-4 flex justify-around text-center">
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold">{mockStats.reviews}</h3>
                                <p className="text-sm text-muted-foreground">Reviews Written</p>
                            </div>
                            <Separator orientation="vertical" className="h-12" />
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold">{mockStats.wishlist}</h3>
                                <p className="text-sm text-muted-foreground">In Wishlist</p>
                            </div>
                        </CardContent>
                    </Card>

                    <section>
                         <div className="space-y-2">
                           <ProfileLink href="#" icon={User} label="Edit Profile" />
                           <ProfileLink href="#" icon={Settings} label="App Settings" />
                           <ProfileLink href="/wishlist" icon={Heart} label="My Wishlist" />
                           <Separator />
                           <ProfileLink icon={LogOut} label="Log Out" onClick={handleLogout} />
                        </div>
                    </section>
                </div>
            </div>
        </>
    )
}
