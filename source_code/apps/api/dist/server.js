import os from 'os';
import dotenv from 'dotenv';
import app from './app.js';
const envPath = [process.cwd(), '.env'].join(os.platform() === 'win32' ? '\\' : '/');
dotenv.config({ path: envPath });
const port = Number(process.env.PORT || 5000);
app.listen(port, () => {
    console.log(`API listening on port ${port}`);
});
//# sourceMappingURL=server.js.map