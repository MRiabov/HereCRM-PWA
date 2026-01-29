import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import AddressAutocomplete from '../components/AddressAutocomplete';
import ActionModal from '../components/ActionModal';

const NewCustomerScreen = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;
    
    const [loading, setLoading] = useState(false);
    const [modalConfig, setModalConfig] = useState({
        isOpen: false,
        title: '',
        message: '',
        type: 'info'
    });
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        company: '',
        mobilePhone: '',
        homePhone: '',
        email: '',
        address: ''
    });
    const [geocodedData, setGeocodedData] = useState(null);
    const [geocoding, setGeocoding] = useState(false);

    useEffect(() => {
        if (id) {
            const fetchCustomer = async () => {
                setLoading(true);
                try {
                    const data = await api.getCustomer(id);
                    
                    // Robust name handling: split full name if separate fields are missing
                    let fName = data.first_name || '';
                    let lName = data.last_name || '';
                    if (!fName && !lName && data.name) {
                        const nameParts = data.name.trim().split(' ');
                        fName = nameParts[0];
                        if (nameParts.length > 1) {
                            lName = nameParts.slice(1).join(' ');
                        }
                    }

                    // Map API response to form data
                    setFormData({
                        firstName: fName,
                        lastName: lName,
                        company: data.company_name || data.company || '',
                        mobilePhone: data.phone || data.mobile_phone || '',
                        homePhone: data.home_phone || '',
                        email: data.email || '',
                        address: data.street || data.address || data.full_address || ''
                    });
                } catch (err) {
                    console.error("Failed to load customer:", err);
                    setModalConfig({
                        isOpen: true,
                        title: 'Load Failed',
                        message: 'Failed to load customer details. Please try again.',
                        type: 'error'
                    });
                } finally {
                    setLoading(false);
                }
            };
            fetchCustomer();
        }
    }, [id]);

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

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        // Simple validation
        if (!formData.firstName?.trim() && !formData.lastName?.trim() && !formData.company?.trim()) {
            setModalConfig({
                isOpen: true,
                title: 'Missing Information',
                message: 'Please provide at least a name or company for the customer.',
                type: 'error'
            });
            return;
        }

        setLoading(true);
        try {
            const payload = {
                first_name: formData.firstName,
                last_name: formData.lastName,
                company_name: formData.company,
                phone: formData.mobilePhone,
                home_phone: formData.homePhone,
                email: formData.email,
                street: formData.address,
                // Add default pipeline stage if creating
                ...(!isEditing && { pipeline_stage: 'NOT_CONTACTED' }) 
            };

            if (isEditing) {
                await api.updateCustomer(id, payload);
            } else {
                await api.createCustomer(payload);
            }
            navigate(-1);
        } catch (err) {
            console.error("Failed to save customer:", err);
            setModalConfig({
                isOpen: true,
                title: 'Save Failed',
                message: `Failed to ${isEditing ? 'update' : 'create'} customer: ` + err.message,
                type: 'error'
            });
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
                <button onClick={handleCancel} className="text-primary font-medium flex items-center gap-1 hover:opacity-70 transition-opacity">
                    <span className="material-symbols-outlined text-xl">close</span>
                    <span>Cancel</span>
                </button>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">{isEditing ? 'Edit Customer' : 'New Customer'}</h1>
                <div className="w-[70px]"></div>
            </header>

            <main className="form-main">
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="form-label" htmlFor="first_name">First Name <span className="text-gray-400 font-normal">(Optional)</span></label>
                            <input 
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className="form-input" 
                                id="first_name" 
                                placeholder="e.g. John" 
                                type="text"
                            />
                        </div>
                        <div>
                            <label className="form-label" htmlFor="last_name">Last Name <span className="text-gray-400 font-normal">(Optional)</span></label>
                            <input 
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className="form-input" 
                                id="last_name" 
                                placeholder="e.g. Doe" 
                                type="text"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="form-label" htmlFor="company">Company <span className="text-gray-400 font-normal">(Optional)</span></label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">business</span>
                            <input 
                                name="company"
                                value={formData.company}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className="form-input pl-11" 
                                id="company" 
                                placeholder="Company Name" 
                                type="text"
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="form-label" htmlFor="mobile_phone">Mobile Phone</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">smartphone</span>
                                <input 
                                    name="mobilePhone"
                                    value={formData.mobilePhone}
                                    onChange={handleInputChange}
                                    autoComplete="off"
                                    className="form-input pl-11" 
                                    id="mobile_phone" 
                                    placeholder="(555) 000-0000" 
                                    type="tel"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="form-label" htmlFor="home_phone">Home Phone</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">phone</span>
                                <input 
                                    name="homePhone"
                                    value={formData.homePhone}
                                    onChange={handleInputChange}
                                    autoComplete="off"
                                    className="form-input pl-11" 
                                    id="home_phone" 
                                    placeholder="(555) 000-0000" 
                                    type="tel"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="form-label" htmlFor="email">Email Address</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
                                <input 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    autoComplete="off"
                                    className="form-input pl-11" 
                                    id="email" 
                                    placeholder="john.doe@example.com" 
                                    type="email"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="form-label" htmlFor="address">Physical Address</label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">location_on</span>
                            <AddressAutocomplete 
                                value={formData.address}
                                onChange={(val) => setFormData(prev => ({ ...prev, address: val }))}
                                className="w-full"
                            />
                            <div className="mt-2 flex justify-between items-center">
                                <button 
                                    type="button"
                                    onClick={handlePreviewAddress}
                                    disabled={geocoding || !formData.address.trim()}
                                    className="text-xs font-bold text-primary hover:text-primary-dark disabled:opacity-50 flex items-center gap-1"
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
                                            className="w-full h-[120px] object-cover"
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
                </div>
            </main>

            <div className="form-footer">
                <button 
                    onClick={handleSubmit}
                    className="form-button-primary"
                >
                    <span className="material-symbols-outlined">{isEditing ? 'save' : 'person_add'}</span>
                    {loading ? 'Saving...' : (isEditing ? 'Save Changes' : 'Save Customer')}
                </button>
            </div>

            <ActionModal 
                isOpen={modalConfig.isOpen}
                onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
                title={modalConfig.title}
                message={modalConfig.message}
                type={modalConfig.type}
            />
        </div>
    );
};

export default NewCustomerScreen;
