import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import { Navbar } from './components/Navbar';
import { Login } from './auth/Login';
import { Register } from './auth/Register';
import { SweetList } from './sweets/SweetList';
import { AdminDashboard } from './admin/AdminDashboard';
import { Toaster } from './components/ui/sonner';
import './App.css';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="min-h-screen bg-gradient-subtle">
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />

                        {/* Protected Routes */}
                        <Route
                            path="/"
                            element={
                                <ProtectedRoute>
                                    <div>
                                        <Navbar />
                                        <main className="container mx-auto px-4 py-8">
                                            <SweetList />
                                        </main>
                                    </div>
                                </ProtectedRoute>
                            }
                        />

                        {/* Admin Routes */}
                        <Route
                            path="/admin"
                            element={
                                <AdminRoute>
                                    <div>
                                        <Navbar />
                                        <main className="container mx-auto px-4 py-8">
                                            <AdminDashboard />
                                        </main>
                                    </div>
                                </AdminRoute>
                            }
                        />

                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>

                    {/* Toast Notifications */}
                    <Toaster position="top-right" richColors closeButton />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;