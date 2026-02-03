import Head from 'next/head';
import FileUpload from '../components/FileUpload';
import SimulationView from '../components/SimulationView';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Support Flow Resilience Testing Engine</title>
        <meta name="description" content="SFRTE Dashboard" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <h1>
          Welcome to the Support Flow Resilience Testing Engine
        </h1>

        <FileUpload />
        <hr />
        <SimulationView />

        {/* The main dashboard components will go here */}
      </main>
    </div>
  );
}