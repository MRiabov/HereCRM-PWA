import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import AddressAutocomplete from '../components/AddressAutocomplete';

const NewQuoteScreen = () => {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        propertyAddress: '',
        phone: '',
        email: '',
        quoteTitle: '',
        notes: ''
    });
    const [geocodedData, setGeocodedData] = useState(null);
    const [geocoding, setGeocoding] = useState(false);

    const [searchParams] = useSearchParams();
    const location = useLocation();
    const customerIdParam = searchParams.get('customerId');
    const [selectedCustomerId, setSelectedCustomerId] = useState(null);
    const [loading, setLoading] = useState(false);

    const [showPhoneInput, setShowPhoneInput] = useState(false);
    const [showEmailInput, setShowEmailInput] = useState(false);
    const [catalog, setCatalog] = useState([]);
    const [errors, setErrors] = useState({});
    
    const [lineItems, setLineItems] = useState([
        { id: Date.now(), description: '', quantity: 1, unitPrice: 0, serviceId: null }
    ]);

    useEffect(() => {
        if (customerIdParam) {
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
                        propertyAddress: data.street || data.address || data.full_address || '',
                        phone: data.phone || '',
                        email: data.email || ''
                    }));
                    if (data.phone) setShowPhoneInput(true);
                    if (data.email) setShowEmailInput(true);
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
                // Attempt to fetch catalog from business settings
                const settings = await api.getBusinessSettings();
                if (settings && settings.service_catalog) {
                    setCatalog(settings.service_catalog);
                } else {
                    // Fallback/Mock data if API doesn't return catalog yet
                    setCatalog([
                        { name: "Window Cleaning", price: 85.00 },
                        { name: "Faucet Repair", price: 120.00 },
                        { name: "AC Tune-up", price: 150.00 },
                        { name: "Emergency Visit", price: 75.00 },
                        { name: "Consultation", price: 50.00 }
                    ]);
                }
            } catch (err) {
                console.error("Failed to fetch service catalog:", err);
            }
        };
        fetchCatalog();
    }, []);

    const handlePreviewAddress = async () => {
        if (!formData.propertyAddress.trim()) return;
        setGeocoding(true);
        try {
            const data = await api.geocode({ address: formData.propertyAddress });
            setGeocodedData(data);
            if (data.full_address) {
                setFormData(prev => ({ ...prev, propertyAddress: data.full_address }));
            }
        } catch (err) {
            console.error("Geocoding failed:", err);
        } finally {
            setGeocoding(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const addLineItem = () => {
        setLineItems([...lineItems, { id: Date.now(), description: '', quantity: 1, unitPrice: 0, serviceId: null }]);
    };

    const updateLineItem = (id, field, value) => {
        setLineItems(items => items.map(item => {
            if (item.id === id) {
                const updates = { [field]: value };
                
                // If description changes, check if it matches a catalog item to auto-fill price
                if (field === 'description') {
                    const catalogItem = catalog.find(c => c.name === value);
                    if (catalogItem) {
                        updates.unitPrice = catalogItem.default_price || catalogItem.price;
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
    
    const removeLineItem = (id) => {
         if (lineItems.length > 1) {
            setLineItems(items => items.filter(item => item.id !== id));
         }
    };

    const calculateTotal = () => {
        return lineItems.reduce((sum, item) => {
            const qty = parseFloat(item.quantity) || 0;
            const price = parseFloat(item.unitPrice) || 0;
            return sum + (qty * price);
        }, 0);
    };

    const [touched, setTouched] = useState({});

    const validateField = (name, value) => {
        let error = null;
        if (name === 'firstName' && !selectedCustomerId && !value?.trim() && !formData.lastName?.trim()) {
            error = "Client name required";
        }
        if (name === 'propertyAddress' && !value?.trim()) {
            error = "Please enter a valid address";
        }
        return error;
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    const validateForm = () => {
        const newErrors = {};

        let error = validateField('firstName', formData.firstName);
        if (error) newErrors.firstName = error;
        
        error = validateField('propertyAddress', formData.propertyAddress);
        if (error) newErrors.propertyAddress = error;
        
        // Line item validation
        const lineItemErrors = lineItems.map(item => {
            if (!item.description?.trim()) return "Description is required";
            return null;
        });
        if (lineItemErrors.some(e => e !== null)) {
            newErrors.lineItems = lineItemErrors;
        }

        setErrors(newErrors);
        setTouched({ firstName: true, propertyAddress: true });
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) {
            return;
        }
        setLoading(true);

        try {
            let customerId = selectedCustomerId;

            // If no customer is selected, create a new one first (similar to NewJobScreen)
            if (!customerId) {
                const newCustomer = await api.createCustomer({
                    name: `${formData.firstName} ${formData.lastName}`.trim(),
                    phone: formData.phone,
                    email: formData.email,
                    street: formData.propertyAddress,
                    pipeline_stage: 'NOT_CONTACTED'
                });
                customerId = newCustomer.id;
                setSelectedCustomerId(customerId);
            }

            const quoteData = {
                customer_id: parseInt(customerId),
                title: formData.quoteTitle || "", // Could also default to "Quote #{id}" in backend if needed
                location: formData.propertyAddress,
                notes: formData.notes,
                items: lineItems.map(item => ({
                    description: item.description,
                    quantity: parseFloat(item.quantity) || 0,
                    unit_price: parseFloat(item.unitPrice) || 0,
                    service_id: item.serviceId
                })),
                total_amount: calculateTotal()
            };
            
            console.log('Creating quote:', quoteData);
            await api.createQuote(quoteData);
            navigate(-1);
        } catch (err) {
            console.error("Failed to save quote:", err);
            showToast(`Failed to create quote: ` + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        navigate(-1);
    };

    return (
        <div className="form-screen">
            <header className="form-header">
                <div className="flex items-center gap-4">
                    <button onClick={handleClose} className="p-1 -ml-1 text-gray-900 dark:text-white">
                        <span className="material-symbols-outlined text-2xl font-light">close</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">New Quote</h1>
                </div>
            </header>

            {Object.keys(errors).length > 0 && (
                <div className="bg-red-50 dark:bg-red-900/10 px-6 py-3 flex items-center gap-3 border-b border-red-100 dark:border-red-900/20">
                    <span className="material-symbols-outlined text-error-red text-xl">error</span>
                    <p className="text-sm font-medium text-error-red">Please fix the errors below to continue.</p>
                </div>
            )}

            <main className="form-main no-scrollbar">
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
                                <span className="material-symbols-outlined text-gray-400">contact_page</span>
                            </div>
                            <div className="flex-1 space-y-4">
                                <div>
                                    <input 
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        onBlur={handleBlur}
                                        autoComplete="off"
                                        className={`w-full px-4 py-3.5 rounded-xl bg-white dark:bg-surface-dark focus:ring-2 outline-none transition-all ${
                                            errors.firstName 
                                                ? 'border-error-red ring-1 ring-error-red focus:ring-error-red' 
                                                : 'border-input-border dark:border-gray-700 focus:ring-primary focus:border-transparent border'
                                        }`} 
                                        placeholder="First name" 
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
                                    placeholder="Last name" 
                                    type="text"
                                />
                            </div>
                        </div>
                        
                        <div className="flex gap-4 items-start">
                            <div className="pt-3.5">
                                <span className="material-symbols-outlined text-gray-400">location_on</span>
                            </div>
                            <div className="flex-1 space-y-2">
                                <AddressAutocomplete 
                                    value={formData.propertyAddress}
                                    onChange={(val) => {
                                        setFormData(prev => ({ ...prev, propertyAddress: val }));
                                        if (errors.propertyAddress) setErrors(prev => ({ ...prev, propertyAddress: null }));
                                    }}
                                    className={`w-full ${errors.propertyAddress ? 'has-error' : ''}`}
                                    placeholder="Property address"
                                    hasIcon={false}
                                    inputName="propertyAddress"
                                    onBlur={(e) => handleBlur({ target: { name: 'propertyAddress', value: formData.propertyAddress } })}
                                />
                                {errors.propertyAddress && <p className="text-xs text-error-red mt-1.5 ml-1">{errors.propertyAddress}</p>}
                                <button 
                                    type="button"
                                    onClick={handlePreviewAddress}
                                    disabled={geocoding || !formData.propertyAddress.trim()}
                                    className="text-xs font-bold text-primary hover:text-primary-dark disabled:opacity-50 flex items-center gap-1"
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
                                                <span className="bg-white/90 dark:bg-gray-800/90 px-3 py-1.5 rounded-lg text-[10px] font-bold text-gray-600 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                                                    OPEN IN GOOGLE MAPS
                                                </span>
                                            </div>
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        {showPhoneInput || formData.phone ? (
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
                                        autoFocus
                                    />
                                </div>
                            </div>
                        ) : (
                            <button 
                                onClick={() => setShowPhoneInput(true)}
                                className="flex items-center gap-4 py-2 hover:opacity-80 transition-opacity w-full text-left"
                            >
                                <span className="material-symbols-outlined text-gray-400">call</span>
                                <span className="text-success-green font-medium">Add Phone Number</span>
                            </button>
                        )}
                        
                        {showEmailInput || formData.email ? (
                            <div className="flex gap-4 items-start">
                                <div className="pt-3.5">
                                    <span className="material-symbols-outlined text-gray-400">mail</span>
                                </div>
                                <div className="flex-1">
                                    <input 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        autoComplete="off"
                                        className="form-input" 
                                        placeholder="Email address" 
                                        type="email"
                                        autoFocus
                                    />
                                </div>
                            </div>
                        ) : (
                            <button 
                                onClick={() => setShowEmailInput(true)}
                                className="flex items-center gap-4 py-2 hover:opacity-80 transition-opacity w-full text-left"
                            >
                                <span className="material-symbols-outlined text-gray-400">mail</span>
                                <span className="text-primary font-medium">Add Email</span>
                            </button>
                        )}
                    </div>
                </div>

                <div className="form-divider"></div>

                <div className="mb-8">
                    <h2 className="form-section-title">Overview</h2>
                    <div className="space-y-4">
                        <input 
                            name="quoteTitle"
                            value={formData.quoteTitle}
                            onChange={handleInputChange}
                            autoComplete="off"
                            className="form-input" 
                            placeholder="Quote title" 
                            type="text"
                        />
                        <textarea 
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            autoComplete="off"
                            className="form-textarea" 
                            placeholder="Notes" 
                            rows="3"
                        ></textarea>
                    </div>
                </div>

                <div className="form-divider"></div>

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
                                    onBlur={(e) => updateLineItem(item.id, 'description', e.target.value)}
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
                                         <label htmlFor={`qty-${item.id}`} className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Qty</label>
                                          <input
                                            id={`qty-${item.id}`}
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) => updateLineItem(item.id, 'quantity', e.target.value)}
                                            autoComplete="off"
                                            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white text-center"
                                         />
                                     </div>
                                     <div className="flex-1">
                                         <label htmlFor={`price-${item.id}`} className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Unit Price</label>
                                         <div className="relative">
                                             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                                             <input
                                                id={`price-${item.id}`}
                                                type="number"
                                                value={item.unitPrice}
                                                onChange={(e) => updateLineItem(item.id, 'unitPrice', e.target.value)}
                                                autoComplete="off"
                                                className="w-full pl-6 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white"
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
                            <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                            <span className="text-2xl font-black text-primary">${calculateTotal().toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </main>

            <div className="form-footer">
                <button 
                    onClick={handleSubmit}
                    className="form-button-primary"
                    disabled={loading}
                >
                    {loading ? 'Creating...' : 'Create Quote'}
                </button>
            </div>
        </div>
    );
};

export default NewQuoteScreen;
