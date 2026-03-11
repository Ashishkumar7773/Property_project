import React, { useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Building2,
    MapPin,
    Users,
    ExternalLink,
    Edit2,
    Trash2
} from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import { cn } from '../../utils/utils';
import AddPropertyForm from './AddPropertyForm';

const properties = [
    {
        id: 1,
        name: 'Sunset Heights A-12',
        address: '123 Sunset Blvd, Los Angeles, CA',
        units: 24,
        occupancy: '92%',
        type: 'Residential',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=400',
    },
    {
        id: 2,
        name: 'Skyline Tower',
        address: '456 Business Way, New York, NY',
        units: 156,
        occupancy: '98%',
        type: 'Commercial',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400',
    },
    {
        id: 3,
        name: 'Oak Ridge Complex',
        address: '789 Forest Ave, Portland, OR',
        units: 48,
        occupancy: '85%',
        type: 'Residential',
        status: 'Maintenance',
        image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=400',
    },
    {
        id: 4,
        name: 'Central Plaza',
        address: '101 City Center, Chicago, IL',
        units: 12,
        occupancy: '100%',
        type: 'Mixed Use',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1428360919266-d9b0f402b13c?auto=format&fit=crop&q=80&w=400',
    },
];

const PropertyList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddProperty = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Properties</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage and track all your real estate assets.</p>
                </div>
                <Button variant="primary" className="flex items-center gap-2" onClick={() => setIsModalOpen(true)}>
                    <Plus className="w-4 h-4" />
                    Add Property
                </Button>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add New Property"
                size="lg"
            >
                <AddPropertyForm
                    onSuccess={handleAddProperty}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>

            <Card>
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by name, address, or type..."
                                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" className="flex items-center gap-2">
                                <Filter className="w-4 h-4" />
                                Filters
                            </Button>
                            <Button variant="outline">Export</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
                {properties.map((property) => (
                    <Card key={property.id} className="group hover:shadow-md transition-all border-slate-200 dark:border-slate-800">
                        <CardContent className="p-0">
                            <div className="flex flex-col sm:flex-row">
                                <div className="w-full sm:w-48 h-48 relative overflow-hidden">
                                    <img
                                        src={property.image}
                                        alt={property.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-2 left-2">
                                        <Badge variant={property.status === 'Active' ? 'success' : 'warning'}>
                                            {property.status}
                                        </Badge>
                                    </div>
                                </div>

                                <div className="flex-1 p-6 flex flex-col justify-between">
                                    <div className="space-y-2">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                                                    {property.name}
                                                </h3>
                                                <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
                                                    <MapPin className="w-3.5 h-3.5" />
                                                    {property.address}
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </div>

                                        <div className="flex items-center gap-4 mt-4">
                                            <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 dark:bg-slate-800 rounded-md text-xs font-medium text-slate-600 dark:text-slate-400">
                                                <Building2 className="w-3.5 h-3.5" />
                                                {property.type}
                                            </div>
                                            <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 dark:bg-slate-800 rounded-md text-xs font-medium text-slate-600 dark:text-slate-400">
                                                <Users className="w-3.5 h-3.5" />
                                                {property.units} Units
                                            </div>
                                            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                                {property.occupancy} Occupied
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="sm" className="text-slate-500 hover:text-indigo-600">
                                                <Edit2 className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="sm" className="text-slate-500 hover:text-rose-600">
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                        <Button variant="outline" size="sm" className="flex items-center gap-2">
                                            View Details
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default PropertyList;
