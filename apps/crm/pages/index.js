import React, { useState } from "react";
import { Button, Form } from "@myorg/ui";

export default function CrmPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h1>CRM App</h1>
      <Button variant="secondary" onClick={() => setShowForm(!showForm)}>
        Open CRM Form
      </Button>
      {showForm && (
        <Form
          title="CRM Form"
          onSubmit={(data) => alert(`CRM form submitted: ${data}`)}
        />
      )}
    </div>
  );
}
