import { useState } from "react";
import orgJson from "../../data/org.json";

interface Role {
  id: number;
  role: string;
  name: string;
  description?: string;
}

export default function Organization() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const handleToggle = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <main>
      <h2>Organization Roles</h2>
      <div>
        {orgJson.roles.map((role: Role) => (
          <div key={role.id}>
            <h3 onClick={() => handleToggle(role.id)}>
              {role.role} – {role.name}
            </h3>
            {expandedId === role.id && role.description && (
              <p>{role.description}</p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
