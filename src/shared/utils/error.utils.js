import { toast } from "sonner";

export function handleApiError(
    err,
    defaultMessage = "An error occurred. Please try again."
) {
    const errors = err?.response?.data?.errors;

    if (errors?.formErrors && errors.formErrors.length > 0) {
        errors.formErrors.forEach((error) => {
            toast.error(error);
        });
    }

    if (errors?.fieldErrors) {
        Object.values(errors.fieldErrors).forEach((fieldErrors) => {
            fieldErrors.forEach((error) => {
                toast.error(error);
            });
        });
    }

    toast.error(err?.response?.data?.message || defaultMessage);
}
