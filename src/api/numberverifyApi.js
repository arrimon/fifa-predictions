import axiosInstance from './axios';

/**
 * Verify a customer phone number.
 * @param {string} phone – The 11-digit local phone number (e.g. "01797093183")
 * @returns {Promise<object>} API response data
 */
export const verifyCustomerNumber = async (phone) => {
    const response = await axiosInstance.get(`/customer-verification/${phone}`);
    return response.data;
};
