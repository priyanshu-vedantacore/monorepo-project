import React, { useState } from "react";
import { Button, Form } from "@myorg/ui";

export default function FoodPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Food App</h1>
      <Button variant="primary" onClick={() => setShowForm(!showForm)}>Open Food Form</Button>
      {showForm && (
        <Form
          title="Food Form"
          onSubmit={(data) => alert(`Food form submitted: ${data}`)}
        />
      )}
    </div>
  );
}
