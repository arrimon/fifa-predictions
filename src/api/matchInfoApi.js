import axiosInstance from './axios';

/**
 * Fetch all FIFA matches.
 * GET /api/fifa-matches
 * @returns {Promise<object>} API response { success, match_date, data: [...] }
 */
export const fetchMatches = async () => {
    const response = await axiosInstance.get('/fifa-matches');
    return response.data;
};

/**
 * Submit match prediction.
 * POST /api/fifa-match-predictions
 * @param {object} payload - { match_id, customer_no, customer_name, prediction_winner }
 * @returns {Promise<object>} API response
 */
export const submitPrediction = async (payload) => {
    const response = await axiosInstance.post('/fifa-match-predictions', payload);
    return response.data;
};
