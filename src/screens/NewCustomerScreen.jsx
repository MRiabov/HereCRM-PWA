import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';

const NewCustomerScreen = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;
    
    const [loading, setLoading] = useState(false);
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
                    alert("Failed to load customer details");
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
                ...(!isEditing && { pipeline_stage: 'new_lead' }) 
            };

            if (isEditing) {
                await api.updateCustomer(id, payload);
            } else {
                await api.createCustomer(payload);
            }
            navigate(-1);
        } catch (err) {
            console.error("Failed to save customer:", err);
            alert(`Failed to ${isEditing ? 'update' : 'create'} customer: ` + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <div className="absolute inset-0 bg-background-light dark:bg-background-dark flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-100 dark:border-gray-800">
                <button onClick={handleCancel} className="text-primary font-medium flex items-center gap-1 hover:opacity-70 transition-opacity">
                    <span className="material-symbols-outlined text-xl">close</span>
                    <span>Cancel</span>
                </button>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">{isEditing ? 'Edit Customer' : 'New Customer'}</h1>
                <div className="w-[70px]"></div>
            </header>

            <main className="flex-1 overflow-y-auto px-6 pt-6 pb-32">
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1" htmlFor="first_name">First Name</label>
                            <input 
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className="w-full px-4 py-3.5 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200" 
                                id="first_name" 
                                placeholder="e.g. John" 
                                type="text"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1" htmlFor="last_name">Last Name</label>
                            <input 
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className="w-full px-4 py-3.5 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200" 
                                id="last_name" 
                                placeholder="e.g. Doe" 
                                type="text"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1" htmlFor="company">Company <span className="text-gray-400 font-normal">(Optional)</span></label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">business</span>
                            <input 
                                name="company"
                                value={formData.company}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3.5 pl-11 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200" 
                                id="company" 
                                placeholder="Company Name" 
                                type="text"
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1" htmlFor="mobile_phone">Mobile Phone</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">smartphone</span>
                                <input 
                                    name="mobilePhone"
                                    value={formData.mobilePhone}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 pl-11 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200" 
                                    id="mobile_phone" 
                                    placeholder="(555) 000-0000" 
                                    type="tel"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1" htmlFor="home_phone">Home Phone</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">phone</span>
                                <input 
                                    name="homePhone"
                                    value={formData.homePhone}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 pl-11 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200" 
                                    id="home_phone" 
                                    placeholder="(555) 000-0000" 
                                    type="tel"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1" htmlFor="email">Email Address</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
                                <input 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 pl-11 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200" 
                                    id="email" 
                                    placeholder="john.doe@example.com" 
                                    type="email"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1" htmlFor="address">Physical Address</label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-4 top-4 text-gray-400">location_on</span>
                            <textarea 
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className="w-full px-4 py-3.5 pl-11 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200 resize-none" 
                                id="address" 
                                placeholder="Street, City, State, Zip" rows="3" >
                            </textarea>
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

            <div className="absolute bottom-0 w-full bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 p-6 pb-10">
                <button 
                    onClick={handleSubmit}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-6 rounded-2xl shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                    <span className="material-symbols-outlined">{isEditing ? 'save' : 'person_add'}</span>
                    {loading ? 'Saving...' : (isEditing ? 'Save Changes' : 'Save Customer')}
                </button>
            </div>
        </div>
    );
};

export default NewCustomerScreen;
