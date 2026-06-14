import { useState, useCallback } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import background from '../assets/background.png';
import Header from '../components/Header';
import PredictionCard from '../components/PredictionCard';
import PromoFooter from '../components/PromoFooter';
import { verifyCustomerNumber } from '../api/numberverifyApi';
import { submitPrediction } from '../api/matchInfoApi';
import { useWorldCupContext } from '../context/contextApi';

const validationSchema = Yup.object({
  phone: Yup.string()
    .required('Phone number is required')
    .matches(/^[0-9]{11}$/, 'Phone number must be exactly 11 digits'),
});

export default function WorldCupPrediction() {
  const { matchup, selectedTeamId } = useWorldCupContext();
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [customerName, setCustomerName] = useState(null);
  const [modal, setModal] = useState(null); // { success, message?, data? }
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formik = useFormik({
    initialValues: {
      phone: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      console.log('Submit clicked', { isVerified, customerName, matchup, selectedTeamId });
      if (!isVerified || !customerName || !matchup || !selectedTeamId) {
        alert(`Cannot submit. Missing data:\nisVerified: ${isVerified}\ncustomerName: ${customerName}\nmatchup: ${!!matchup}\nselectedTeamId: ${selectedTeamId}`);
        return;
      }

      const selectedTeam = matchup.teams.find((t) => t.id === selectedTeamId);
      if (!selectedTeam) {
        alert('Selected team not found in matchup!');
        return;
      }

      setIsSubmitting(true);
      try {
        const payload = {
          match_id: matchup.id,
          customer_no: values.phone,
          customer_name: customerName,
          prediction_winner: selectedTeam.name,
        };

        const res = await submitPrediction(payload);
        setModal({ type: 'submit_success', message: 'Successfully Submitted.' });
        // optionally reset the form here
        // formik.resetForm();
        // setIsVerified(false);
        // setCustomerName(null);
      } catch (error) {
        setModal({ type: 'submit_error', message: error.response?.data?.message || 'Failed to submit prediction' });
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const handleCloseModal = useCallback(() => {
    setModal(null);
  }, []);

  const handleVerify = useCallback(async () => {
    const phone = formik.values.phone;
    if (phone.length !== 11) return;

    setIsVerifying(true);
    try {
      const res = await verifyCustomerNumber(phone);

      if (res.success && res.data && res.data.length > 0) {
        setIsVerified(true);
        const name = res.data[0].customer_name || res.data[0].cdCustomerName;
        setCustomerName(name);
        setModal({ success: true, message: res.message, data: res.data });
      } else {
        setIsVerified(false);
        setCustomerName(null);
        setModal({ success: false, message: res.message || 'Verification failed.' });
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        'আপনাকে ভেরিফাইড কাস্টমার হতে হবে। দয়া করে প্রথমে রেজিস্টার করে আসুন।';

      setIsVerified(false);
      setCustomerName(null);
      setModal({ success: false, message: errorMessage });
    } finally {
      setIsVerifying(false);
    }
  }, [formik.values.phone]);

  // Reset verification when phone number changes
  const handlePhoneChange = useCallback(
    (val) => {
      formik.setFieldValue('phone', val);
      if (isVerified) {
        setIsVerified(false);
        setCustomerName(null);
      }
    },
    [formik, isVerified],
  );

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col overflow-x-hidden overflow-y-auto bg-[#07190e] text-white">
      <img
        src={background}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-top sm:object-center"
      />

      <div
        className="relative z-10 mx-auto flex h-full w-full max-w-[1180px] flex-col px-2 sm:px-6 sm:py-4 lg:px-8"
        style={{
          paddingTop: 'max(0.35rem, env(safe-area-inset-top))',
          paddingBottom: 'max(0.25rem, env(safe-area-inset-bottom))',
        }}
      >
        <div className="flex min-h-0 flex-1 flex-col items-center justify-between gap-1 sm:justify-between sm:gap-4">
          <div className="w-full shrink-0">
            <Header />
          </div>

          <div className="flex w-full min-h-0 flex-1 items-center justify-center">
            <div className="w-full">
              <PredictionCard
                phone={formik.values.phone}
                setPhone={handlePhoneChange}
                onPhoneBlur={() => formik.setFieldTouched('phone', true)}
                phoneError={formik.touched.phone && formik.errors.phone ? formik.errors.phone : null}
                onSubmit={formik.handleSubmit}
                onVerify={handleVerify}
                isVerifying={isVerifying}
                isVerified={isVerified}
                isSubmitting={isSubmitting}
                modal={modal}
                onCloseModal={handleCloseModal}
              />
            </div>
          </div>

          <PromoFooter />
        </div>
      </div>
    </div>
  );
}
