"use client";

import { useEffect, useState } from "react";

export function ProbeIsland() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return <p data-testid="probe">{hydrated ? "hidratado" : "servidor"}</p>;
}
