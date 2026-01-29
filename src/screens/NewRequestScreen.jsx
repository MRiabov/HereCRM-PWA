import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import AddressAutocomplete from '../components/AddressAutocomplete';
import { useSettings } from '../context/SettingsContext';

const NewRequestScreen = () => {
    const navigate = useNavigate();
    const { showToast } = useToast();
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
        urgency: 'MEDIUM',
        expectedValue: '',
        followUpDate: new Date().toISOString().split('T')[0]
    });

    const [selectedCustomerId, setSelectedCustomerId] = useState(null);
    const [geocodedData, setGeocodedData] = useState(null);
    const [geocoding, setGeocoding] = useState(false);

    // Line Items State
    const [lineItems, setLineItems] = useState([
        { id: Date.now(), description: '', quantity: 1, unitPrice: 0, serviceId: null }
    ]);
    const [catalog, setCatalog] = useState([]);
    const { settings } = useSettings();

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
                        urgency: data.urgency || 'MEDIUM',
                        expectedValue: data.expected_value || '',
                        followUpDate: data.follow_up_date ? data.follow_up_date.split('T')[0] : new Date().toISOString().split('T')[0]
                    });

                    if (data.line_items && data.line_items.length > 0) {
                        setLineItems(data.line_items.map(item => ({
                            id: item.id || Date.now() + Math.random(),
                            description: item.description,
                            quantity: item.quantity,
                            unitPrice: item.unit_price,
                            serviceId: item.service_id
                        })));
                    }
                } catch (err) {
                    console.error("Failed to load request:", err);
                    showToast("Failed to load request: " + err.message);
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

    useEffect(() => {
        const fetchCatalog = async () => {
            try {
                const services = await api.listServices();
                setCatalog(services);
            } catch (err) {
                console.error("Failed to fetch service catalog:", err);
            }
        };
        fetchCatalog();
    }, []);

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

    // Line Item Handlers
    const addLineItem = () => {
        setLineItems([
            ...lineItems,
            { id: Date.now(), description: '', quantity: 1, unitPrice: 0, serviceId: null }
        ]);
    };

    const removeLineItem = (id) => {
        if (lineItems.length > 1) {
            setLineItems(lineItems.filter(item => item.id !== id));
        }
    };

    const updateLineItem = (id, field, value) => {
        setLineItems(items => items.map(item => {
            if (item.id === id) {
                const updates = { [field]: value };
                
                // If description changes, check if it matches a catalog item to auto-fill price
                if (field === 'description') {
                    const catalogItem = catalog.find(c => c.name === value);
                    if (catalogItem) {
                        updates.unitPrice = catalogItem.default_price;
                        updates.serviceId = catalogItem.id;
                    } else {
                        updates.serviceId = null;
                    }
                }
                
                return { ...item, ...updates };
            }
            return item;
        }));
    };

    const calculateTotal = () => {
        return lineItems.reduce((sum, item) => {
            const quantity = parseFloat(item.quantity) || 0;
            const price = parseFloat(item.unitPrice) || 0;
            return sum + (quantity * price);
        }, 0);
    };

    const handleSubmit = async () => {
        const newErrors = {};
        if (!selectedCustomerId && !formData.firstName?.trim() && !formData.lastName?.trim()) {
            newErrors.firstName = "Name is required";
        }
        if (!formData.description?.trim()) {
            newErrors.description = "Description is required";
        }

        // Line item validation
        const lineItemErrors = lineItems.map(item => {
            if (!item.description?.trim()) return "Description is required";
            return null;
        });
        if (lineItemErrors.some(e => e !== null)) {
            newErrors.lineItems = lineItemErrors;
        }
        
        if (Object.keys(newErrors).length > 0) {
            showToast("Please fix the errors below to continue.");
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            let customerId = selectedCustomerId;

            if (!customerId && (formData.firstName || formData.lastName)) {
                const newCustomer = await api.createCustomer({
                    first_name: formData.firstName,
                    last_name: formData.lastName,
                    phone: formData.phone,
                    street: formData.address,
                    pipeline_stage: 'NOT_CONTACTED'
                });
                customerId = newCustomer.id;
            }

            const totalAmount = calculateTotal();
            const requestData = {
                customer_id: customerId,
                description: formData.description,
                urgency: formData.urgency,
                expected_value: formData.expectedValue ? parseFloat(formData.expectedValue) : totalAmount,
                subtotal: totalAmount,
                items: lineItems.map(item => ({
                    description: item.description,
                    quantity: parseFloat(item.quantity) || 0,
                    unit_price: parseFloat(item.unitPrice) || 0,
                    service_id: item.serviceId
                })),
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
            
            navigate('/requests');
        } catch (err) {
            console.error("Failed to save request:", err);
            showToast("Failed to save request: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <div className="form-screen">
            <header className="form-header">
                <div className="flex items-center gap-4">
                    <button onClick={handleCancel} className="p-1 -ml-1 text-gray-900 dark:text-white">
                        <span className="material-symbols-outlined text-2xl font-light">close</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">{requestIdParam ? 'Edit Request' : 'New Request'}</h1>
                </div>
            </header>

            <main className="form-main no-scrollbar">
                {/* Client Info Section */}
                <div className="mb-8">
                    <h2 className="form-section-title">Client info</h2>
                    <div className="space-y-4">
                        <button 
                            onClick={() => navigate(`/search?selectMode=customer&returnTo=${encodeURIComponent(location.pathname + location.search)}`)}
                            className="form-button-secondary"
                        >
                            <span className="material-symbols-outlined text-primary">search</span>
                            <span>Select Existing Client</span>
                        </button>
                        
                        <div className="flex gap-4 items-start pt-2">
                            <div className="pt-3.5">
                                <span className="material-symbols-outlined text-gray-400">person</span>
                            </div>
                            <div className="flex-1 space-y-4">
                                <div>
                                    <input 
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        autoComplete="off"
                                        className={`w-full px-4 py-3.5 rounded-xl bg-white dark:bg-surface-dark focus:ring-2 outline-none transition-all ${
                                            errors.firstName 
                                                ? 'border-error-red ring-1 ring-error-red focus:ring-error-red' 
                                                : 'border-input-border dark:border-gray-700 focus:ring-primary focus:border-transparent border'
                                        }`} 
                                        placeholder="First Name" 
                                        type="text"
                                    />
                                    {errors.firstName && <p className="text-xs text-error-red mt-1.5 ml-1">{errors.firstName}</p>}
                                </div>
                                <input 
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    autoComplete="off"
                                    className="w-full px-4 py-3.5 rounded-xl border border-input-border dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none" 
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
                                    autoComplete="off"
                                    className="form-input" 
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
                                    onChange={(val) => {
                                        setFormData(prev => ({ ...prev, address: val }));
                                        if (errors.address) setErrors(prev => ({ ...prev, address: null }));
                                    }}
                                    placeholder="Property address"
                                    hasIcon={false}
                                    className={`w-full px-4 py-3.5 rounded-xl bg-white dark:bg-surface-dark focus:ring-2 outline-none transition-all ${
                                        errors.address 
                                            ? 'border-error-red ring-1 ring-error-red focus:ring-error-red' 
                                            : 'border-input-border dark:border-gray-700 focus:ring-primary focus:border-transparent border'
                                    }`}
                                />
                                {errors.address && <p className="text-xs text-error-red mt-1.5 ml-1">{errors.address}</p>}
                                <button 
                                    type="button"
                                    onClick={handlePreviewAddress}
                                    disabled={geocoding || !formData.address.trim()}
                                    className="text-xs font-bold text-primary hover:text-primary-dark disabled:opacity-50 flex items-center gap-1 mt-2"
                                >
                                    {geocoding ? "Checking..." : <><span className="material-symbols-outlined text-sm">map</span> Preview on Map</>}
                                </button>
                                {geocodedData && geocodedData.latitude && (
                                    <div className="mt-2 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm">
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
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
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

                <div className="form-divider"></div>

                {/* Request Details Section */}
                <div className="mb-8">
                    <h2 className="form-section-title">Request details</h2>
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <textarea 
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className={`form-textarea ${errors.description ? 'border-error-red ring-1 ring-error-red' : ''}`} 
                                placeholder="Problem/Description" 
                                rows="4"
                            ></textarea>
                            {errors.description && <p className="text-xs text-error-red ml-1">{errors.description}</p>}
                        </div>
                        
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">Urgency</label>
                            <div className="grid grid-cols-3 gap-3">
                                {['LOW', 'MEDIUM', 'HIGH'].map((u) => (
                                    <button 
                                        key={u}
                                        onClick={() => handleUrgencyChange(u)}
                                        className={`py-2.5 rounded-lg border font-bold text-xs transition-all ${
                                            formData.urgency === u 
                                            ? 'border-2 border-primary bg-primary/5 text-primary' 
                                            : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:border-primary hover:text-primary'
                                        }`}
                                    >
                                        {u}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="form-divider"></div>

                {/* Line Items Section */}
                <div className="mb-8">
                    <h2 className="form-section-title">Line Items</h2>
                    <div className="space-y-4">
                        {lineItems.map((item) => (
                            <div key={item.id} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl space-y-3">
                                 <input
                                    placeholder="Description"
                                    list="service-catalog"
                                    value={item.description}
                                    onChange={(e) => {
                                        updateLineItem(item.id, 'description', e.target.value);
                                        if (errors.lineItems) {
                                            const newLIErrors = [...errors.lineItems];
                                            newLIErrors[lineItems.findIndex(li => li.id === item.id)] = null;
                                            setErrors(prev => ({ ...prev, lineItems: newLIErrors }));
                                        }
                                    }}
                                     autoComplete="off"
                                     className={`w-full px-3 py-2 rounded-lg border bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white ${
                                         errors.lineItems?.[lineItems.findIndex(li => li.id === item.id)] 
                                             ? 'border-error-red ring-1 ring-error-red' 
                                             : 'border-gray-200 dark:border-gray-700'
                                     }`}
                                  />
                                 {errors.lineItems?.[lineItems.findIndex(li => li.id === item.id)] && (
                                     <p className="text-[10px] text-error-red font-bold mt-1 ml-1">
                                         {errors.lineItems[lineItems.findIndex(li => li.id === item.id)]}
                                     </p>
                                 )}
                                 <datalist id="service-catalog">
                                     {catalog.map((catItem, idx) => (
                                         <option key={idx} value={catItem.name} />
                                     ))}
                                 </datalist>
                                 <div className="flex gap-3">
                                     <div className="w-20">
                                         <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Qty</label>
                                         <input
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) => updateLineItem(item.id, 'quantity', e.target.value)}
                                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark text-center"
                                         />
                                     </div>
                                     <div className="flex-1">
                                         <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Unit Price</label>
                                         <div className="relative">
                                             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                                             <input
                                                type="number"
                                                value={item.unitPrice}
                                                onChange={(e) => updateLineItem(item.id, 'unitPrice', e.target.value)}
                                                className="w-full pl-6 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark"
                                             />
                                         </div>
                                     </div>
                                     <div className="w-24 text-right">
                                         <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Total</label>
                                         <p className="py-2 font-bold text-gray-900 dark:text-white">
                                             ${((parseFloat(item.quantity) || 0) * (parseFloat(item.unitPrice) || 0)).toFixed(2)}
                                         </p>
                                     </div>
                                 </div>
                                 {lineItems.length > 1 && (
                                     <button onClick={() => removeLineItem(item.id)} className="text-red-500 text-xs font-medium flex items-center gap-1 hover:opacity-80">
                                         <span className="material-symbols-outlined text-sm">delete</span> Remove Item
                                     </button>
                                 )}
                            </div>
                        ))}
                        
                        <button onClick={addLineItem} className="w-full py-3 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl text-gray-500 font-medium hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined">add</span>
                            Add Line Item
                        </button>

                        <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-800">
                            <span className="text-lg font-bold text-gray-900 dark:text-white">Total Estimated</span>
                            <span className="text-2xl font-black text-primary">${calculateTotal().toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <div className="form-divider"></div>

                <div className="mb-8">
                    <h2 className="form-section-title">Planning</h2>
                    <div className="space-y-4">
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Follow-up Date</label>
                            <input 
                                name="followUpDate"
                                value={formData.followUpDate}
                                onChange={handleInputChange}
                                className="form-input" 
                                type="date"
                            />
                        </div>
                        <div className="relative">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Explicit Expected Value (Optional)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
                                <input 
                                    name="expectedValue"
                                    value={formData.expectedValue}
                                    onChange={handleInputChange}
                                    autoComplete="off"
                                    className="form-input pl-8" 
                                    placeholder="Overrides total if set" 
                                    type="number"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <div className="form-footer">
                <button 
                    onClick={handleSubmit}
                    disabled={loading}
                    className="form-button-primary"
                >
                    {loading ? 'Saving...' : (requestIdParam ? 'Save Changes' : 'Save Request')}
                </button>
            </div>
        </div>
    );
};

export default NewRequestScreen;