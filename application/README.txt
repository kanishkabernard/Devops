In this setup, each tier resides in its own isolated container, communicating over a private virtual network.

Frontend (Presentation Tier): A React app served via Nginx.

Backend (Application Tier): A Node.js or Python API handling logic and DB queries.

Database (Data Tier): A PostgreSQL instance with a persistent volume.
