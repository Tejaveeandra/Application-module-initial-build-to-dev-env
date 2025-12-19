import React from "react";
import PaymentPopup from "../../../../widgets/PaymentPopup/whole-payment-popup/PaymentPopup.jsx";
 
const SchoolPaymentPopup = ({ onClose, formData, siblings, detailsObject, applicationDetailsData, onSuccess }) => {
  // Debug: Log props received by PaymentPopupContainer
  console.log("📦 ===== SCHOOL PAYMENT POPUP CONTAINER =====");
  console.log("applicationDetailsData:", applicationDetailsData);
  console.log("detailsObject:", detailsObject);
  console.log("detailsObject.status:", detailsObject?.status);
  console.log("============================================");
  
  return (
    <PaymentPopup
      onClose={onClose}
      title="Complete Application Sale & Confirmation"
      formData={formData}
      siblings={siblings}
      detailsObject={detailsObject}
      applicationDetailsData={applicationDetailsData}
      type="school"
      isConfirmation={true}
      onSuccess={onSuccess}
    />
  );
};
 
export default SchoolPaymentPopup;