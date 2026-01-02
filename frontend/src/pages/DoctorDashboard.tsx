import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Layout } from '../components/ui/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Plus, Search, FileText, User, Calendar, Loader2, X, UserPlus, ChevronDown, Clock, ChevronRight } from 'lucide-react';
import { api } from '../services/api';

interface Patient {
    id: string;
    name: string;
    email: string;
}

interface Parent {
    id: string;
    name: string;
    email: string;
    phone?: string;
}

interface ClinicalRecord {
    id: string;
    patientId: string;
    professionalId: string;
    title: string;
    content: string;
    date: string;
}

export const DoctorDashboard = () => {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [isLoadingPatients, setIsLoadingPatients] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    // Patient Modal State
    const [showNewPatientModal, setShowNewPatientModal] = useState(false);
    const [newPatientName, setNewPatientName] = useState('');
    const [newPatientDob, setNewPatientDob] = useState('');
    const [isCreatingPatient, setIsCreatingPatient] = useState(false);
    const [createError, setCreateError] = useState('');

    // Parent Management State
    const [parents, setParents] = useState<Parent[]>([]);
    const [isLoadingParents, setIsLoadingParents] = useState(false);
    const [selectedParentId, setSelectedParentId] = useState('');
    const [showCreateParentForm, setShowCreateParentForm] = useState(false);
    const [newParentName, setNewParentName] = useState('');
    const [newParentEmail, setNewParentEmail] = useState('');
    const [newParentPhone, setNewParentPhone] = useState('');
    const [isCreatingParent, setIsCreatingParent] = useState(false);
    const [parentError, setParentError] = useState('');

    // History Modal State
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    const [clinicalRecords, setClinicalRecords] = useState<ClinicalRecord[]>([]);
    const [isLoadingRecords, setIsLoadingRecords] = useState(false);
    const [expandedRecordId, setExpandedRecordId] = useState<string | null>(null);

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        setIsLoadingPatients(true);
        try {
            const response = await api.get('/patients');
            setPatients(response.data);
        } catch (error) {
            console.error('Failed to fetch patients', error);
        } finally {
            setIsLoadingPatients(false);
        }
    };

    const fetchParents = async () => {
        setIsLoadingParents(true);
        try {
            const response = await api.get('/parents');
            setParents(response.data);
        } catch (error) {
            console.error('Failed to fetch parents', error);
            toast.error('Failed to load parents list');
        } finally {
            setIsLoadingParents(false);
        }
    };

    const fetchClinicalRecords = async (patientId: string) => {
        setIsLoadingRecords(true);
        try {
            const response = await api.get('/clinical-records', {
                params: { patientId }
            });
            setClinicalRecords(response.data);
        } catch (error) {
            console.error('Failed to fetch clinical records', error);
            toast.error('Failed to load clinical records');
            setClinicalRecords([]);
        } finally {
            setIsLoadingRecords(false);
        }
    };

    const handleOpenNewPatientModal = () => {
        fetchParents();
        setShowNewPatientModal(true);
        // Reset form state
        setNewPatientName('');
        setNewPatientDob('');
        setSelectedParentId('');
        setShowCreateParentForm(false);
        setCreateError('');
        setParentError('');
    };

    const handleCloseModal = () => {
        setShowNewPatientModal(false);
        setShowCreateParentForm(false);
        setNewPatientName('');
        setNewPatientDob('');
        setSelectedParentId('');
        setNewParentName('');
        setNewParentEmail('');
        setNewParentPhone('');
        setCreateError('');
        setParentError('');
    };

    const handleOpenHistoryModal = () => {
        if (!selectedPatient) return;
        fetchClinicalRecords(selectedPatient);
        setShowHistoryModal(true);
        setExpandedRecordId(null);
    };

    const handleCloseHistoryModal = () => {
        setShowHistoryModal(false);
        setClinicalRecords([]);
        setExpandedRecordId(null);
    };

    const handleCreateParent = async () => {
        if (!newParentName.trim() || !newParentEmail.trim()) {
            setParentError('Name and email are required');
            return;
        }

        setIsCreatingParent(true);
        setParentError('');
        try {
            const response = await api.post('/parents', {
                name: newParentName.trim(),
                email: newParentEmail.trim(),
                phone: newParentPhone.trim() || undefined
            });
            setSelectedParentId(response.data.id);
            setShowCreateParentForm(false);
            setNewParentName('');
            setNewParentEmail('');
            setNewParentPhone('');
            fetchParents();
            toast.success('Parent created successfully');
        } catch (error: any) {
            console.error(error);
            const msg = error.response?.data?.message || 'Failed to create parent. Email may already exist.';
            setParentError(msg);
            toast.error(msg);
        } finally {
            setIsCreatingParent(false);
        }
    };

    const handleSaveRecord = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedPatient) return;

        setIsSaving(true);
        try {
            await api.post('/clinical-records', {
                patientId: selectedPatient,
                title,
                content,
                date: new Date().toISOString(),
                professionalId: 'uuid-placeholder-or-from-token'
            });
            toast.success('Clinical record saved successfully!');
            setTitle('');
            setContent('');
        } catch (error) {
            console.error(error);
            toast.error('Failed to save record.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleCreatePatient = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation: parentId is required
        if (!selectedParentId) {
            setCreateError('Please select or create a parent first');
            toast.error('Parent selection is required');
            return;
        }

        setIsCreatingPatient(true);
        setCreateError('');
        try {
            await api.post('/patients', {
                name: newPatientName,
                dateOfBirth: newPatientDob,
                parentId: selectedParentId
            });
            handleCloseModal();
            fetchPatients();
            toast.success('Patient registered successfully');
        } catch (error: any) {
            console.error(error);
            const msg = error.response?.data?.message || 'Failed to create patient';
            setCreateError(msg);
            toast.error(msg);
        } finally {
            setIsCreatingPatient(false);
        }
    };

    const formatDate = (dateString: string) => {
        try {
            return new Date(dateString).toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch {
            return dateString;
        }
    };

    const selectedPatientData = patients.find(p => p.id === selectedPatient);
    const selectedParentData = parents.find(p => p.id === selectedParentId);

    return (
        <Layout>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Sidebar - Patient List */}
                <div className="space-y-4">
                    <Card className="p-4 h-[calc(100vh-12rem)] flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-semibold text-primary flex items-center gap-2">
                                <User className="h-4 w-4" />
                                My Patients
                            </h2>
                            <Button size="sm" variant="ghost" onClick={handleOpenNewPatientModal}>
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="relative mb-4">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-text-muted" />
                            <input
                                className="w-full pl-9 pr-4 py-2 bg-slate-50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                placeholder="Search patient..."
                            />
                        </div>
                        <div className="space-y-2 flex-1 overflow-y-auto pr-1 custom-scrollbar">
                            {isLoadingPatients ? (
                                <div className="flex justify-center p-4">
                                    <Loader2 className="animate-spin text-primary" />
                                </div>
                            ) : patients.length === 0 ? (
                                <p className="text-sm text-text-muted text-center p-4">No patients found.</p>
                            ) : (
                                patients.map(patient => (
                                    <button
                                        key={patient.id}
                                        onClick={() => setSelectedPatient(patient.id)}
                                        className={`w-full text-left p-3 rounded-lg transition-colors flex items-center justify-between group ${selectedPatient === patient.id
                                            ? 'bg-primary text-white'
                                            : 'hover:bg-slate-50'
                                            }`}
                                    >
                                        <div>
                                            <p className="font-medium">{patient.name}</p>
                                            <p className={`text-xs ${selectedPatient === patient.id ? 'text-blue-100' : 'text-text-muted'}`}>
                                                Patient
                                            </p>
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>
                    </Card>
                </div>

                {/* Main Content */}
                <div className="md:col-span-2">
                    {selectedPatientData ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold text-primary">Record for {selectedPatientData.name}</h2>
                                <Button variant="outline" size="sm" onClick={handleOpenHistoryModal}>
                                    <Calendar className="mr-2 h-4 w-4" />
                                    History
                                </Button>
                            </div>

                            <Card>
                                <form onSubmit={handleSaveRecord} className="space-y-4">
                                    <div>
                                        <h3 className="font-medium text-lg mb-4 flex items-center gap-2 text-primary">
                                            <FileText className="h-5 w-5" />
                                            New Clinical Record
                                        </h3>
                                        <Input
                                            placeholder="Record Title (e.g., Initial Assessment)"
                                            value={title}
                                            onChange={e => setTitle(e.target.value)}
                                            required
                                            className="mb-4"
                                        />
                                        <textarea
                                            className="w-full h-40 p-4 rounded-xl border-2 border-slate-200 focus:border-primary focus:ring-primary focus:outline-none resize-none"
                                            placeholder="Clinical observations..."
                                            value={content}
                                            onChange={e => setContent(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="flex justify-end">
                                        <Button type="submit" isLoading={isSaving}>
                                            <Plus className="mr-2 h-4 w-4" />
                                            Save Record
                                        </Button>
                                    </div>
                                </form>
                            </Card>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-text-muted opacity-60 min-h-[400px]">
                            <User className="h-16 w-16 mb-4" />
                            <p>Select a patient to start managing records</p>
                        </div>
                    )}
                </div>
            </div>

            {/* New Patient Modal */}
            {showNewPatientModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
                    <Card className="w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
                        <button
                            onClick={handleCloseModal}
                            className="absolute right-4 top-4 text-text-muted hover:text-text"
                        >
                            <X size={20} />
                        </button>

                        <h2 className="text-xl font-bold text-primary mb-6">Register New Patient</h2>

                        <form onSubmit={handleCreatePatient} className="space-y-6">
                            {/* Parent Selection Section */}
                            <div className="space-y-4 p-4 bg-slate-50 rounded-xl">
                                <h3 className="font-medium text-primary flex items-center gap-2">
                                    <UserPlus className="h-4 w-4" />
                                    Parent / Guardian
                                </h3>

                                {!showCreateParentForm ? (
                                    <>
                                        {/* Parent Dropdown */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700">
                                                Select Existing Parent
                                            </label>
                                            <div className="relative">
                                                <select
                                                    value={selectedParentId}
                                                    onChange={(e) => setSelectedParentId(e.target.value)}
                                                    className="w-full p-3 pr-10 rounded-lg border-2 border-slate-200 focus:border-primary focus:outline-none appearance-none bg-white"
                                                    disabled={isLoadingParents}
                                                >
                                                    <option value="">
                                                        {isLoadingParents ? 'Loading...' : '-- Select a parent --'}
                                                    </option>
                                                    {parents.map(parent => (
                                                        <option key={parent.id} value={parent.id}>
                                                            {parent.name} ({parent.email})
                                                        </option>
                                                    ))}
                                                </select>
                                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                                            </div>
                                            {selectedParentData && (
                                                <p className="text-xs text-green-600">
                                                    ✓ Selected: {selectedParentData.name}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex-1 h-px bg-slate-300" />
                                            <span className="text-xs text-slate-500">OR</span>
                                            <div className="flex-1 h-px bg-slate-300" />
                                        </div>

                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setShowCreateParentForm(true)}
                                            className="w-full"
                                        >
                                            <UserPlus className="mr-2 h-4 w-4" />
                                            Create New Parent
                                        </Button>
                                    </>
                                ) : (
                                    /* Create Parent Form */
                                    <div className="space-y-4 animate-in slide-in-from-top-2">
                                        <Input
                                            label="Parent Name"
                                            value={newParentName}
                                            onChange={e => setNewParentName(e.target.value)}
                                            placeholder="Full name"
                                            required
                                        />
                                        <Input
                                            label="Parent Email"
                                            type="email"
                                            value={newParentEmail}
                                            onChange={e => setNewParentEmail(e.target.value)}
                                            placeholder="email@example.com"
                                            required
                                        />
                                        <Input
                                            label="Phone (optional)"
                                            type="tel"
                                            value={newParentPhone}
                                            onChange={e => setNewParentPhone(e.target.value)}
                                            placeholder="11999999999"
                                        />

                                        {parentError && (
                                            <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                                                {parentError}
                                            </div>
                                        )}

                                        <div className="flex gap-2">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => {
                                                    setShowCreateParentForm(false);
                                                    setParentError('');
                                                }}
                                            >
                                                Cancel
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                onClick={handleCreateParent}
                                                isLoading={isCreatingParent}
                                            >
                                                Create Parent
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Patient Info Section */}
                            <div className="space-y-4">
                                <h3 className="font-medium text-primary flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    Patient Information
                                </h3>
                                <Input
                                    label="Full Name"
                                    value={newPatientName}
                                    onChange={e => setNewPatientName(e.target.value)}
                                    required
                                    placeholder="Child's Name"
                                />
                                <Input
                                    label="Date of Birth"
                                    type="date"
                                    value={newPatientDob}
                                    onChange={e => setNewPatientDob(e.target.value)}
                                    required
                                />
                            </div>

                            {createError && (
                                <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                                    {createError}
                                </div>
                            )}

                            <div className="flex justify-end gap-2 pt-2">
                                <Button type="button" variant="ghost" onClick={handleCloseModal}>
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    isLoading={isCreatingPatient}
                                    disabled={!selectedParentId}
                                >
                                    Register Patient
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}

            {/* History Modal */}
            {showHistoryModal && selectedPatientData && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
                    <Card className="w-full max-w-2xl relative max-h-[90vh] overflow-hidden flex flex-col">
                        <button
                            onClick={handleCloseHistoryModal}
                            className="absolute right-4 top-4 text-text-muted hover:text-text z-10"
                        >
                            <X size={20} />
                        </button>

                        <div className="mb-4">
                            <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                                <Clock className="h-5 w-5" />
                                Clinical History
                            </h2>
                            <p className="text-sm text-text-muted mt-1">
                                Records for {selectedPatientData.name}
                            </p>
                        </div>

                        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                            {isLoadingRecords ? (
                                <div className="flex justify-center items-center py-12">
                                    <Loader2 className="animate-spin text-primary h-8 w-8" />
                                </div>
                            ) : clinicalRecords.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-text-muted">
                                    <FileText className="h-12 w-12 mb-3 opacity-50" />
                                    <p>No clinical records found</p>
                                    <p className="text-sm">Create a new record to get started</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {clinicalRecords.map(record => (
                                        <div
                                            key={record.id}
                                            className="border rounded-xl overflow-hidden transition-all duration-200 hover:shadow-md"
                                        >
                                            <button
                                                onClick={() => setExpandedRecordId(
                                                    expandedRecordId === record.id ? null : record.id
                                                )}
                                                className="w-full p-4 text-left flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors"
                                            >
                                                <div className="flex-1 min-w-0">
                                                    <h4 className="font-medium text-primary truncate">
                                                        {record.title}
                                                    </h4>
                                                    <p className="text-xs text-text-muted flex items-center gap-1 mt-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {formatDate(record.date)}
                                                    </p>
                                                </div>
                                                <ChevronRight
                                                    className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${expandedRecordId === record.id ? 'rotate-90' : ''
                                                        }`}
                                                />
                                            </button>

                                            {expandedRecordId === record.id && (
                                                <div className="p-4 border-t bg-white animate-in slide-in-from-top-2 duration-200">
                                                    <p className="text-sm text-slate-700 whitespace-pre-wrap">
                                                        {record.content}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mt-4 pt-4 border-t flex justify-end">
                            <Button variant="ghost" onClick={handleCloseHistoryModal}>
                                Close
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </Layout>
    );
};
