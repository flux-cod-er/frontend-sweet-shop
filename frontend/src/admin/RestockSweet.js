import React, { useState } from 'react';
import axiosInstance from '../api/axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { PackagePlus } from 'lucide-react';

export const RestockSweet = ({ sweets, onSuccess }) => {
    const [selectedSweetId, setSelectedSweetId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const selectedSweet = sweets.find((s) => s._id === selectedSweetId);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedSweetId) {
            toast.error('Please select a sweet');
            return;
        }

        const restockQty = parseInt(quantity, 10);

        if (isNaN(restockQty) || restockQty <= 0) {
            toast.error('Please enter a valid quantity');
            return;
        }

        setIsSubmitting(true);

        try {
            await axiosInstance.post(`/api/sweets/${selectedSweetId}/restock`, {
                quantity: restockQty,
            });

            toast.success('Sweet restocked successfully!');
            setSelectedSweetId('');
            setQuantity('');
            if (onSuccess) onSuccess();
        } catch (error) {
            console.error('Restock error:', error);
            toast.error(error.response?.data?.message || 'Failed to restock sweet');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="max-w-2xl border-border/50 shadow-elegant">
            <CardHeader>
                <CardTitle className="font-display">Restock Sweet</CardTitle>
                <CardDescription>Add more quantity to existing items</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="sweet">Select Sweet *</Label>
                        <Select
                            value={selectedSweetId}
                            onValueChange={setSelectedSweetId}
                            disabled={isSubmitting}
                        >
                            <SelectTrigger className="transition-all duration-300 focus:shadow-elegant">
                                <SelectValue placeholder="Choose a sweet to restock" />
                            </SelectTrigger>
                            <SelectContent>
                                {sweets.length > 0 ? (
                                    sweets.map((sweet) => (
                                        <SelectItem key={sweet._id} value={sweet._id}>
                                            <div className="flex items-center justify-between w-full">
                                                <span>{sweet.name}</span>
                                                <span className="ml-4 text-xs text-muted-foreground">
                                                    ({sweet.quantity} in stock)
                                                </span>
                                            </div>
                                        </SelectItem>
                                    ))
                                ) : (
                                    <SelectItem value="none" disabled>
                                        No sweets available
                                    </SelectItem>
                                )}
                            </SelectContent>
                        </Select>
                    </div>

                    {selectedSweet && (
                        <div className="p-4 rounded-lg border border-border bg-muted/30 animate-fade-in">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold">{selectedSweet.name}</h4>
                                <Badge variant="outline">{selectedSweet.category}</Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>Price: ${selectedSweet.price.toFixed(2)}</span>
                                <span
                                    className={`font-medium ${
                                        selectedSweet.quantity === 0
                                            ? 'text-destructive'
                                            : selectedSweet.quantity < 10
                                            ? 'text-secondary-foreground'
                                            : 'text-success'
                                    }`}
                                >
                                    Current stock: {selectedSweet.quantity}
                                </span>
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="quantity">Quantity to Add *</Label>
                        <Input
                            id="quantity"
                            type="number"
                            min="1"
                            placeholder="Enter quantity to add"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            disabled={isSubmitting || !selectedSweetId}
                            className="transition-all duration-300 focus:shadow-elegant"
                        />
                        {quantity && selectedSweet && (
                            <p className="text-sm text-muted-foreground">
                                New stock will be:{' '}
                                <span className="font-semibold text-success">
                                    {selectedSweet.quantity + parseInt(quantity || 0, 10)}
                                </span>
                            </p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting || !selectedSweetId}
                        className="w-full sm:w-auto bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    >
                        {isSubmitting ? (
                            <div className="flex items-center gap-2">
                                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-primary-foreground"></div>
                                Restocking...
                            </div>
                        ) : (
                            <>
                                <PackagePlus className="w-4 h-4 mr-2" />
                                Restock
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};