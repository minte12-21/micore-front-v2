// Address of the Node/Express server (the "server" folder)
export const API = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/$/, '');
