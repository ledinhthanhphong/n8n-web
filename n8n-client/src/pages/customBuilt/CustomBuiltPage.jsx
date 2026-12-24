import { toast } from "react-toastify";
import { useFormik } from "formik";

import CustomBuiltHero from "../../components/custom-built/CustomBuiltHero";
import CustomBuiltProcess from "../../components/custom-built/CustomBuiltProcess";
import CustomBuiltQuoteForm from "../../components/custom-built/CustomBuiltQuoteForm";
import CustomBuiltUseCases from "../../components/custom-built/CustomBuiltUseCases";

import quoteApi from "../../api/quote.api";
import quoteValidation from "../../validation/quote.validation";

const CustomBuiltPage = () => {
  const form = useFormik({
    initialValues: {
      companyName: "",
      contactPerson: "",
      email: "",
      budget: "",
      timeline: "",
      description: "",
    },
    validationSchema: quoteValidation,
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        const payload = {
          companyName: values.companyName.trim(),
          contactPerson: values.contactPerson.trim(),
          email: values.email.trim(),
          budget: values.budget,
          timeline: values.timeline,
          description: values.description.trim(),
        };

        const res = await quoteApi.requestQuote(payload);

        if (res?.success === false) {
          throw new Error(res.message);
        }

        toast.success("Request sent successfully!");
        resetForm();
      } catch (error) {
        const message =
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong!";

        toast.error(message);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="home-page custom-built">
      <CustomBuiltHero />
      <CustomBuiltProcess />
      <CustomBuiltUseCases />
      <CustomBuiltQuoteForm form={form} />
    </div>
  );
};

export default CustomBuiltPage;
