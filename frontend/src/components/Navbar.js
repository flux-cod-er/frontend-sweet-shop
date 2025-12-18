import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';
import { Candy, LayoutDashboard, LogOut, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

export const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        toast.success('Logged out successfully');
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border/50 shadow-sm">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-elegant group-hover:shadow-glow transition-all duration-300">
                            <Candy className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <span className="text-xl font-display font-bold gradient-text-primary">
                            Sweet Shop
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    {user && (
                        <div className="flex items-center gap-4">
                            <Link to="/">
                                <Button
                                    variant={isActive('/') ? 'default' : 'ghost'}
                                    size="sm"
                                    className={isActive('/') ? 'bg-gradient-primary' : ''}
                                >
                                    <ShoppingBag className="w-4 h-4 mr-2" />
                                    Shop
                                </Button>
                            </Link>

                            {user.isAdmin && (
                                <Link to="/admin">
                                    <Button
                                        variant={isActive('/admin') ? 'default' : 'ghost'}
                                        size="sm"
                                        className={isActive('/admin') ? 'bg-gradient-accent' : ''}
                                    >
                                        <LayoutDashboard className="w-4 h-4 mr-2" />
                                        Dashboard
                                    </Button>
                                </Link>
                            )}

                            {/* User Info & Logout */}
                            <div className="flex items-center gap-3 ml-2 pl-3 border-l border-border">
                                <div className="text-right">
                                    <p className="text-sm font-medium">{user.username}</p>
                                    {user.isAdmin && (
                                        <span className="inline-block px-2 py-0.5 text-xs font-medium bg-gradient-gold rounded-full text-secondary-foreground">
                                            Admin
                                        </span>
                                    )}
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleLogout}
                                    className="hover:bg-destructive/10 hover:text-destructive"
                                >
                                    <LogOut className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};