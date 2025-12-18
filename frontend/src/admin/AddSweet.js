import React, { useState } from 'react';
import axiosInstance from '../api/axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';

const categories = ['Chocolate', 'Candy', 'Gummy', 'Lollipop', 'Truffle', 'Other'];

export const AddSweet = ({ onSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        quantity: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.name || !formData.category || !formData.price || !formData.quantity) {
            toast.error('Please fill in all fields');
            return;
        }

        const price = parseFloat(formData.price);
        const quantity = parseInt(formData.quantity, 10);

        if (isNaN(price) || price <= 0) {
            toast.error('Please enter a valid price');
            return;
        }

        if (isNaN(quantity) || quantity < 0) {
            toast.error('Please enter a valid quantity');
            return;
        }

        setIsSubmitting(true);

        try {
            await axiosInstance.post('/api/sweets', {
                name: formData.name,
                category: formData.category,
                price,
                quantity,
            });

            toast.success('Sweet added successfully!');
            setFormData({ name: '', category: '', price: '', quantity: '' });
            if (onSuccess) onSuccess();
        } catch (error) {
            console.error('Add sweet error:', error);
            toast.error(error.response?.data?.message || 'Failed to add sweet');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="max-w-2xl border-border/50 shadow-elegant">
            <CardHeader>
                <CardTitle className="font-display">Add New Sweet</CardTitle>
                <CardDescription>Add a new item to your inventory</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Sweet Name *</Label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="e.g., Belgian Dark Chocolate"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                disabled={isSubmitting}
                                className="transition-all duration-300 focus:shadow-elegant"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="category">Category *</Label>
                            <Select
                                value={formData.category}
                                onValueChange={(value) => setFormData({ ...formData, category: value })}
                                disabled={isSubmitting}
                            >
                                <SelectTrigger className="transition-all duration-300 focus:shadow-elegant">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((cat) => (
                                        <SelectItem key={cat} value={cat}>
                                            {cat}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="price">Price ($) *</Label>
                            <Input
                                id="price"
                                type="number"
                                step="0.01"
                                min="0"
                                placeholder="9.99"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                disabled={isSubmitting}
                                className="transition-all duration-300 focus:shadow-elegant"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="quantity">Initial Quantity *</Label>
                            <Input
                                id="quantity"
                                type="number"
                                min="0"
                                placeholder="100"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                disabled={isSubmitting}
                                className="transition-all duration-300 focus:shadow-elegant"
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto bg-gradient-accent hover:shadow-glow transition-all duration-300"
                    >
                        {isSubmitting ? (
                            <div className="flex items-center gap-2">
                                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-accent-foreground"></div>
                                Adding...
                            </div>
                        ) : (
                            <>
                                <Plus className="w-4 h-4 mr-2" />
                                Add Sweet
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};