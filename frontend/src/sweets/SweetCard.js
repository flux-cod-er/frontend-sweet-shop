import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ShoppingCart, AlertCircle } from 'lucide-react';
import axiosInstance from '../api/axios';
import { toast } from 'sonner';

// Sweet images mapping
const sweetImages = [
    'https://images.unsplash.com/photo-1623053045271-e53d909ef33b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjaG9jb2xhdGVzfGVufDB8fHx8MTc2NjA1OTc3NHww&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1695649912699-435a5bc20203?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBjaG9jb2xhdGVzfGVufDB8fHx8MTc2NjA1OTc3NHww&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1586195831800-24f14c992cea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBjaG9jb2xhdGVzfGVufDB8fHx8MTc2NjA1OTc3NHww&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1590080962109-8ecca91c26c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBjaG9jb2xhdGVzfGVufDB8fHx8MTc2NjA1OTc3NHww&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1720415247385-a8b038c708ce?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxhcnRpc2FuYWwlMjBjYW5kaWVzfGVufDB8fHx8MTc2NjA1OTc4MHww&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1576712967455-c8d22580e9be?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxhcnRpc2FuYWwlMjBjYW5kaWVzfGVufDB8fHx8MTc2NjA1OTc4MHww&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1716581859411-6869efb91874?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxhcnRpc2FuYWwlMjBjYW5kaWVzfGVufDB8fHx8MTc2NjA1OTc4MHww&ixlib=rb-4.1.0&q=85',
    'https://images.pexels.com/photos/965623/pexels-photo-965623.jpeg',
];

const getRandomImage = () => {
    return sweetImages[Math.floor(Math.random() * sweetImages.length)];
};

const categoryColors = {
    chocolate: 'bg-gradient-primary text-primary-foreground',
    candy: 'bg-gradient-accent text-accent-foreground',
    gummy: 'bg-gradient-gold text-secondary-foreground',
    lollipop: 'bg-accent/20 text-accent',
    truffle: 'bg-primary/20 text-primary',
    default: 'bg-secondary/20 text-secondary-foreground',
};

export const SweetCard = ({ sweet, onPurchaseSuccess }) => {
    const [isPurchasing, setIsPurchasing] = useState(false);
    const [imageUrl] = useState(() => getRandomImage());

    const handlePurchase = async () => {
        if (sweet.quantity === 0) {
            toast.error('This item is out of stock');
            return;
        }

        setIsPurchasing(true);

        try {
            await axiosInstance.post(`/api/sweets/${sweet._id}/purchase`);
            toast.success(`Successfully purchased ${sweet.name}!`);
            if (onPurchaseSuccess) {
                onPurchaseSuccess();
            }
        } catch (error) {
            console.error('Purchase error:', error);
            toast.error(error.response?.data?.message || 'Failed to purchase item');
        } finally {
            setIsPurchasing(false);
        }
    };

    const categoryColor = categoryColors[sweet.category?.toLowerCase()] || categoryColors.default;
    const isOutOfStock = sweet.quantity === 0;

    return (
        <Card className="group overflow-hidden premium-card border-border/50 flex flex-col h-full">
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-muted">
                <img
                    src={imageUrl}
                    alt={sweet.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {isOutOfStock && (
                    <div className="absolute inset-0 bg-foreground/80 flex items-center justify-center">
                        <div className="text-center">
                            <AlertCircle className="w-8 h-8 text-destructive mx-auto mb-2" />
                            <p className="text-sm font-semibold text-background">Out of Stock</p>
                        </div>
                    </div>
                )}
                {!isOutOfStock && sweet.quantity < 10 && (
                    <div className="absolute top-3 right-3">
                        <Badge variant="destructive" className="shadow-lg">
                            Only {sweet.quantity} left
                        </Badge>
                    </div>
                )}
            </div>

            <CardHeader className="flex-grow">
                <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg font-display line-clamp-2">{sweet.name}</CardTitle>
                    <Badge className={`${categoryColor} shrink-0`}>
                        {sweet.category}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="space-y-2">
                <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-display font-bold gradient-text-primary">
                        ${sweet.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                        {sweet.quantity} in stock
                    </span>
                </div>
            </CardContent>

            <CardFooter className="mt-auto">
                <Button
                    onClick={handlePurchase}
                    disabled={isOutOfStock || isPurchasing}
                    className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                >
                    {isPurchasing ? (
                        <div className="flex items-center gap-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-primary-foreground"></div>
                            Processing...
                        </div>
                    ) : (
                        <>
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                        </>
                    )}
                </Button>
            </CardFooter>
        </Card>
    );
};