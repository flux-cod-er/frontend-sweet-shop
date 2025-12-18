import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axios';
import { AddSweet } from './AddSweet';
import { RestockSweet } from './RestockSweet';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Trash2, Package, TrendingUp, AlertCircle, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

export const AdminDashboard = () => {
    const [sweets, setSweets] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [stats, setStats] = useState({
        total: 0,
        inStock: 0,
        lowStock: 0,
        outOfStock: 0,
        totalValue: 0,
    });

    const calculateStats = (sweetsData) => {
        const total = sweetsData.length;
        const inStock = sweetsData.filter((s) => s.quantity > 10).length;
        const lowStock = sweetsData.filter((s) => s.quantity > 0 && s.quantity <= 10).length;
        const outOfStock = sweetsData.filter((s) => s.quantity === 0).length;
        const totalValue = sweetsData.reduce((sum, s) => sum + s.price * s.quantity, 0);

        setStats({ total, inStock, lowStock, outOfStock, totalValue });
    };

    const fetchSweets = async () => {
        try {
            const response = await axiosInstance.get('/api/sweets');
            setSweets(response.data);
            calculateStats(response.data);
        } catch (error) {
            console.error('Error fetching sweets:', error);
            toast.error('Failed to load sweets');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchSweets();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
            return;
        }

        try {
            await axiosInstance.delete(`/api/sweets/${id}`);
            toast.success('Sweet deleted successfully');
            fetchSweets();
        } catch (error) {
            console.error('Delete error:', error);
            toast.error(error.response?.data?.message || 'Failed to delete sweet');
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
                <p className="text-muted-foreground">Loading dashboard...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-4xl font-display font-bold gradient-text-accent mb-2">
                    Admin Dashboard
                </h1>
                <p className="text-muted-foreground">Manage your sweet inventory and operations</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="border-border/50 shadow-elegant">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Items
                        </CardTitle>
                        <Package className="w-4 h-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-display font-bold">{stats.total}</div>
                    </CardContent>
                </Card>

                <Card className="border-border/50 shadow-elegant">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            In Stock
                        </CardTitle>
                        <TrendingUp className="w-4 h-4 text-success" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-display font-bold text-success">{stats.inStock}</div>
                    </CardContent>
                </Card>

                <Card className="border-border/50 shadow-elegant">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Low Stock
                        </CardTitle>
                        <AlertCircle className="w-4 h-4 text-secondary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-display font-bold text-secondary-foreground">
                            {stats.lowStock}
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-border/50 shadow-elegant">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Inventory Value
                        </CardTitle>
                        <DollarSign className="w-4 h-4 text-accent" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-display font-bold gradient-text-accent">
                            ${stats.totalValue.toFixed(2)}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Low Stock Alert */}
            {stats.lowStock > 0 && (
                <Alert className="border-secondary/50 bg-secondary/10">
                    <AlertCircle className="h-4 w-4 text-secondary-foreground" />
                    <AlertDescription className="text-secondary-foreground">
                        <strong>{stats.lowStock}</strong> item{stats.lowStock !== 1 ? 's' : ''} running low on
                        stock. Consider restocking soon.
                    </AlertDescription>
                </Alert>
            )}

            {/* Tabs */}
            <Tabs defaultValue="add" className="w-full">
                <TabsList className="grid w-full max-w-md grid-cols-3">
                    <TabsTrigger value="add">Add Sweet</TabsTrigger>
                    <TabsTrigger value="restock">Restock</TabsTrigger>
                    <TabsTrigger value="manage">Manage</TabsTrigger>
                </TabsList>

                <TabsContent value="add" className="mt-6">
                    <AddSweet onSuccess={fetchSweets} />
                </TabsContent>

                <TabsContent value="restock" className="mt-6">
                    <RestockSweet sweets={sweets} onSuccess={fetchSweets} />
                </TabsContent>

                <TabsContent value="manage" className="mt-6">
                    <Card className="border-border/50 shadow-elegant">
                        <CardHeader>
                            <CardTitle className="font-display">Inventory Management</CardTitle>
                            <CardDescription>View and manage all sweet items</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {sweets.length > 0 ? (
                                <div className="space-y-3">
                                    {sweets.map((sweet) => (
                                        <div
                                            key={sweet._id}
                                            className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:shadow-elegant transition-all duration-300"
                                        >
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h4 className="font-semibold">{sweet.name}</h4>
                                                    <Badge variant="outline" className="text-xs">
                                                        {sweet.category}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                    <span className="font-medium text-foreground">
                                                        ${sweet.price.toFixed(2)}
                                                    </span>
                                                    <span
                                                        className={`font-medium ${
                                                            sweet.quantity === 0
                                                                ? 'text-destructive'
                                                                : sweet.quantity < 10
                                                                ? 'text-secondary-foreground'
                                                                : 'text-success'
                                                        }`}
                                                    >
                                                        {sweet.quantity} in stock
                                                    </span>
                                                </div>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleDelete(sweet._id, sweet.name)}
                                                className="hover:bg-destructive/10 hover:text-destructive"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                                    <p className="text-muted-foreground">No sweets in inventory yet</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
};