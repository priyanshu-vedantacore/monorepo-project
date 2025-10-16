import React, { useState } from "react";
import { Button, Form } from "@myorg/ui";

export default function RetailPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Retail App</h1>
      <Button variant="outlined" onClick={() => setShowForm(!showForm)}>Open Retail Form</Button>
      {showForm && (
        <Form
          title="Retail Form"
          onSubmit={(data) => alert(`Retail form submitted: ${data}`)}
        />
      )}
    </div>
  );
}
