import React from "react";
import { useFormikContext } from "formik";

import Button from "../Button";

function SubmitButton({ title, disabled = false }) {
  const { handleSubmit } = useFormikContext();

  return <Button title={title} onPress={handleSubmit} disabled={disabled} />;
}

export default SubmitButton;
