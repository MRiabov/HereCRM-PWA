import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { api } from '../services/api';
import AddressAutocomplete from '../components/AddressAutocomplete';

const NewRequestScreen = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const location = useLocation();
    const customerIdParam = searchParams.get('customerId');
    const requestIdParam = searchParams.get('requestId');

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        address: '',
        description: '',
        urgency: 'Medium',
        expectedValue: '',
        expectedLineItems: '',
        followUpDate: new Date().toISOString().split('T')[0]
    });

    const [selectedCustomerId, setSelectedCustomerId] = useState(null);
    const [geocodedData, setGeocodedData] = useState(null);
    const [geocoding, setGeocoding] = useState(false);

    useEffect(() => {
        if (requestIdParam) {
            const fetchRequest = async () => {
                setLoading(true);
                try {
                    const data = await api.getRequest(requestIdParam);
                    
                    let fName = '';
                    let lName = '';
                    
                    if (data.customer) {
                        setSelectedCustomerId(data.customer.id);
                        fName = data.customer.first_name || '';
                        lName = data.customer.last_name || '';
                        if (!fName && !lName && data.customer.name) {
                            const parts = data.customer.name.trim().split(' ');
                            fName = parts[0];
                            if (parts.length > 1) lName = parts.slice(1).join(' ');
                        }
                    } else if (data.customer_details) {
                        const parts = (data.customer_details.name || '').trim().split(' ');
                        fName = parts[0];
                        if (parts.length > 1) lName = parts.slice(1).join(' ');
                    }

                    setFormData({
                        firstName: fName,
                        lastName: lName,
                        phone: data.customer?.phone || data.customer_details?.phone || '',
                        address: data.customer?.street || data.customer_details?.address || '',
                        description: data.description || '',
                        urgency: data.urgency || 'Medium',
                        expectedValue: data.expected_value || '',
                        expectedLineItems: data.expected_line_items || '',
                        followUpDate: data.follow_up_date ? data.follow_up_date.split('T')[0] : new Date().toISOString().split('T')[0]
                    });
                } catch (err) {
                    console.error("Failed to load request:", err);
                    alert("Failed to load request: " + err.message);
                } finally {
                    setLoading(false);
                }
            };
            fetchRequest();
        }
    }, [requestIdParam]);

    useEffect(() => {
        if (customerIdParam && !requestIdParam) {
            setSelectedCustomerId(customerIdParam);
            const fetchCustomer = async () => {
                setLoading(true);
                try {
                    const data = await api.getCustomer(customerIdParam);
                    
                    // Robust name handling
                    let fName = data.first_name || '';
                    let lName = data.last_name || '';
                    if (!fName && !lName && data.name) {
                        const parts = data.name.trim().split(' ');
                        fName = parts[0];
                        if (parts.length > 1) {
                            lName = parts.slice(1).join(' ');
                        }
                    }

                    setFormData(prev => ({
                        ...prev,
                        firstName: fName,
                        lastName: lName,
                        phone: data.phone || '',
                        address: data.street || data.address || data.full_address || ''
                    }));
                } catch (err) {
                    console.error("Failed to load customer for pre-fill:", err);
                } finally {
                    setLoading(false);
                }
            };
            fetchCustomer();
        }
    }, [customerIdParam]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePreviewAddress = async () => {
        if (!formData.address.trim()) return;
        setGeocoding(true);
        try {
            const data = await api.geocode({ address: formData.address });
            setGeocodedData(data);
            if (data.full_address) {
                setFormData(prev => ({ ...prev, address: data.full_address }));
            }
        } catch (err) {
            console.error("Geocoding failed:", err);
        } finally {
            setGeocoding(false);
        }
    };

    const handleUrgencyChange = (urgency) => {
        setFormData(prev => ({ ...prev, urgency }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            let customerId = selectedCustomerId;

            // If no customer is selected, we might want to create one or just use the details
            // For now, following the pattern of NewJob/NewQuote:
            if (!customerId && (formData.firstName || formData.lastName)) {
                const newCustomer = await api.createCustomer({
                    first_name: formData.firstName,
                    last_name: formData.lastName,
                    phone: formData.phone,
                    street: formData.address,
                    pipeline_stage: 'new_lead'
                });
                customerId = newCustomer.id;
            }

            const requestData = {
                customer_id: customerId,
                description: formData.description,
                urgency: formData.urgency,
                expected_value: formData.expectedValue ? parseFloat(formData.expectedValue) : null,
                expected_line_items: formData.expectedLineItems,
                follow_up_date: formData.followUpDate,
                customer_details: {
                    name: `${formData.firstName} ${formData.lastName}`.trim(),
                    phone: formData.phone,
                    address: formData.address
                }
            };

            if (requestIdParam) {
                await api.updateRequest(requestIdParam, requestData);
            } else {
                await api.createRequest(requestData);
            }
            
            navigate(-1);
        } catch (err) {
            console.error("Failed to save request:", err);
            alert("Failed to save request: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <div className="form-screen">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between sticky top-0 z-20 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-4">
                    <button onClick={handleCancel} className="p-1 -ml-1 text-gray-900 dark:text-white">
                        <span className="material-symbols-outlined text-2xl font-light">close</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">{requestIdParam ? 'Edit Request' : 'New Request'}</h1>
                </div>
                <div className="flex items-center">
                    <span className="material-symbols-outlined text-2xl text-gray-900 dark:text-white">auto_awesome</span>
                </div>
            </header>

            <main className="flex-1 px-6 pt-6 pb-32 overflow-y-auto no-scrollbar">
                {/* Client Info Section */}
                <div className="mb-8">
                    <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Client info</h2>
                    <div className="space-y-4">
                        <button 
                            onClick={() => navigate(`/search?selectMode=customer&returnTo=${encodeURIComponent(location.pathname + location.search)}`)}
                            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                            <span className="material-symbols-outlined text-success-green">search</span>
                            <span className="text-success-green font-medium">Select Existing Client</span>
                        </button>
                        
                        <div className="flex gap-4 items-start pt-2">
                            <div className="pt-3.5">
                                <span className="material-symbols-outlined text-gray-400">person</span>
                            </div>
                            <div className="flex-1 space-y-4">
                                <input 
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                                    placeholder="First Name" 
                                    type="text"
                                />
                                <input 
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                                    placeholder="Last Name" 
                                    type="text"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="pt-3.5">
                                <span className="material-symbols-outlined text-gray-400">call</span>
                            </div>
                            <div className="flex-1">
                                <input 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                                    placeholder="Phone number" 
                                    type="tel"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="pt-3.5">
                                <span className="material-symbols-outlined text-gray-400">location_on</span>
                            </div>
                            <div className="flex-1">
                                <AddressAutocomplete 
                                    value={formData.address}
                                    onChange={(val) => setFormData(prev => ({ ...prev, address: val }))}
                                    placeholder="Property address"
                                    hasIcon={false}
                                />
                                <div className="mt-2 flex justify-between items-center px-1">
                                    <button 
                                        type="button"
                                        onClick={handlePreviewAddress}
                                        disabled={geocoding || !formData.address.trim()}
                                        className="text-[10px] font-bold text-primary hover:text-primary-dark disabled:opacity-50 flex items-center gap-1 uppercase tracking-wider"
                                    >
                                        {geocoding ? "Checking..." : <><span className="material-symbols-outlined text-sm">map</span> Preview on Map</>}
                                    </button>
                                </div>
                                {geocodedData && geocodedData.latitude && (
                                    <div className="mt-3 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm">
                                        <a 
                                            href={`https://www.google.com/maps?q=${geocodedData.latitude},${geocodedData.longitude}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="block relative group"
                                        >
                                            <img 
                                                src={`https://static-maps.yandex.ru/1.x/?ll=${geocodedData.longitude},${geocodedData.latitude}&size=450,150&z=14&l=map&pt=${geocodedData.longitude},${geocodedData.latitude},pm2rdm`}
                                                alt="Location Preview"
                                                className="w-full h-[100px] object-cover"
                                            />
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center text-center">
                                                <span className="bg-white/90 dark:bg-gray-800/90 px-3 py-1.5 rounded-lg text-[10px] font-bold text-gray-600 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity shadow-md uppercase tracking-tighter">
                                                    OPEN IN GOOGLE MAPS
                                                </span>
                                            </div>
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-1 bg-gray-50 dark:bg-gray-900 -mx-6 mb-8"></div>

                {/* Request Details Section */}
                <div className="mb-8">
                    <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Request details</h2>
                    <div className="space-y-4">
                        <div>
                            <textarea 
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none text-gray-900 dark:text-white" 
                                placeholder="Problem/Description" 
                                rows="4"
                            ></textarea>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wide">Urgency</label>
                            <div className="grid grid-cols-3 gap-3">
                                {['Low', 'Medium', 'High'].map((u) => (
                                    <button 
                                        key={u}
                                        onClick={() => handleUrgencyChange(u)}
                                        className={`py-2.5 rounded-lg border font-medium text-sm transition-all ${
                                            formData.urgency === u 
                                            ? 'border-2 border-primary bg-primary/5 text-primary font-semibold' 
                                            : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary hover:text-primary'
                                        }`}
                                    >
                                        {u}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-1 bg-gray-50 dark:bg-gray-900 -mx-6 mb-8"></div>

                {/* Estimated Scope Section */}
                <div className="mb-8">
                    <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Estimated Scope</h2>
                    <div className="space-y-4">
                        <div className="flex gap-4 items-center">
                            <div className="flex-1">
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
                                    <input 
                                        name="expectedValue"
                                        value={formData.expectedValue}
                                        onChange={handleInputChange}
                                        className="w-full pl-8 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                                        placeholder="Expected Job Value" 
                                        type="number"
                                    />
                                </div>
                            </div>
                        </div>
                        <div>
                            <input 
                                name="expectedLineItems"
                                value={formData.expectedLineItems}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                                placeholder="Expected Line Items (e.g., Gutter cleaning)" 
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="pt-3.5">
                                <span className="material-symbols-outlined text-gray-400">calendar_today</span>
                            </div>
                            <div className="flex-1">
                                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 ml-1">Follow-up Date</label>
                                <input 
                                    name="followUpDate"
                                    value={formData.followUpDate}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                                    type="date"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white dark:from-background-dark dark:via-background-dark to-transparent pt-10">
                <button 
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                    {loading ? 'Saving...' : (requestIdParam ? 'Save Changes' : 'Save Request')}
                </button>
            </div>
        </div>
    );
};

export default NewRequestScreen;
