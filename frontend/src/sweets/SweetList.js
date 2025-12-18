import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axios';
import { SweetCard } from './SweetCard';
import { SweetSearch } from './SweetSearch';
import { Button } from '../components/ui/button';
import { RefreshCw, Package } from 'lucide-react';
import { toast } from 'sonner';

export const SweetList = () => {
    const [sweets, setSweets] = useState([]);
    const [filteredSweets, setFilteredSweets] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const fetchSweets = async () => {
        try {
            const response = await axiosInstance.get('/api/sweets');
            setSweets(response.data);
            setFilteredSweets(response.data);
        } catch (error) {
            console.error('Error fetching sweets:', error);
            toast.error('Failed to load sweets');
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    };

    useEffect(() => {
        fetchSweets();
    }, []);

    const handleSearch = async (searchTerm) => {
        if (!searchTerm.trim()) {
            setFilteredSweets(sweets);
            return;
        }

        try {
            const response = await axiosInstance.get(`/api/sweets/search?query=${searchTerm}`);
            setFilteredSweets(response.data);
        } catch (error) {
            console.error('Search error:', error);
            // Fallback to client-side filtering if API fails
            const filtered = sweets.filter((sweet) =>
                sweet.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredSweets(filtered);
        }
    };

    const handleRefresh = () => {
        setIsRefreshing(true);
        fetchSweets();
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                <p className="text-muted-foreground">Loading our sweet collection...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold gradient-text-primary mb-2">
                        Our Sweet Collection
                    </h2>
                    <p className="text-muted-foreground">
                        {filteredSweets.length} premium {filteredSweets.length === 1 ? 'item' : 'items'} available
                    </p>
                </div>
                <Button
                    variant="outline"
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    className="hover:shadow-elegant transition-all duration-300"
                >
                    <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                    Refresh
                </Button>
            </div>

            {/* Search */}
            <SweetSearch onSearch={handleSearch} />

            {/* Sweet Grid */}
            {filteredSweets.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
                    {filteredSweets.map((sweet) => (
                        <SweetCard key={sweet._id} sweet={sweet} onPurchaseSuccess={fetchSweets} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 animate-fade-in">
                    <div className="w-20 h-20 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                        <Package className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-display font-semibold mb-2">No sweets found</h3>
                    <p className="text-muted-foreground">
                        {sweets.length === 0
                            ? 'No sweets available yet. Check back soon!'
                            : 'Try adjusting your search terms'}
                    </p>
                </div>
            )}
        </div>
    );
};