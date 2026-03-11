import React from 'react';
import { useForm } from 'react-hook-form';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const AddPropertyForm = ({ onSuccess, onCancel }) => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log('Form data:', data);
        onSuccess();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Property Name"
                    placeholder="e.g. Sunset Heights"
                    {...register('name', { required: 'Property name is required' })}
                    error={errors.name?.message}
                />
                <Input
                    label="Property Type"
                    placeholder="e.g. Residential, Commercial"
                    {...register('type', { required: 'Property type is required' })}
                    error={errors.type?.message}
                />
            </div>

            <Input
                label="Address"
                placeholder="Full street address"
                {...register('address', { required: 'Address is required' })}
                error={errors.address?.message}
            />

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <Input
                    label="Total Units"
                    type="number"
                    placeholder="0"
                    {...register('units', { required: 'Required' })}
                    error={errors.units?.message}
                />
                <Input
                    label="Floors"
                    type="number"
                    placeholder="0"
                    {...register('floors')}
                />
                <Input
                    label="Year Built"
                    type="number"
                    placeholder="YYYY"
                    {...register('yearBuilt')}
                />
            </div>

            <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
                <textarea
                    className="w-full h-32 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    placeholder="Brief description of the property..."
                    {...register('description')}
                />
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" type="button" onClick={onCancel}>Cancel</Button>
                <Button variant="primary" type="submit">Create Property</Button>
            </div>
        </form>
    );
};

export default AddPropertyForm;
