import { useState } from 'react';

export default function SimulationView() {
  const [personaId, setPersonaId] = useState('');
  const [flowId, setFlowId] = useState('');
  const [simulationResult, setSimulationResult] = useState(null);

  const handleRunSimulation = async () => {
    try {
      const response = await fetch('/api/simulation/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ personaId, flowId }),
      });
      const data = await response.json();
      setSimulationResult(data);
    } catch (error) {
      console.error(error);
      alert('Error running simulation.');
    }
  };

  return (
    <div>
      <h2>Run Simulation</h2>
      <input
        type="text"
        placeholder="Persona ID"
        value={personaId}
        onChange={(e) => setPersonaId(e.target.value)}
      />
      <input
        type="text"
        placeholder="Flow ID"
        value={flowId}
        onChange={(e) => setFlowId(e.target.value)}
      />
      <button onClick={handleRunSimulation}>Run Simulation</button>

      {simulationResult && (
        <div>
          <h3>Conversation</h3>
          <pre>{JSON.stringify(simulationResult.conversation, null, 2)}</pre>
          <h3>Validation Results</h3>
          <pre>{JSON.stringify(simulationResult.validationResults, null, 2)}</pre>
          <a href="/api/export/csv" download="report.csv">
            <button>Export CSV</button>
          </a>
          <a href="/api/export/pdf" download="report.pdf">
            <button>Export PDF</button>
          </a>
        </div>
      )}
    </div>
  );
}