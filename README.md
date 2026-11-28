# EXE SHA-256 Hash API (Render)

A small Node.js/Express API that returns the authorized EXE SHA-256 hash stored in a Render environment variable.

## Endpoints

- `GET /` — service information
- `GET /health` — health check
- `GET /api/hash` — returns the configured SHA-256 hash as plain text

## Deploy to Render

1. Extract this ZIP.
2. Create a new GitHub repository and upload the files in this folder.
3. In Render, choose **New → Web Service** and connect that repository.
4. Use these settings:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
5. In Render → your service → **Environment**, add:
   - Key: `EXE_SHA256`
   - Value: your EXE's 64-character SHA-256 hash
6. Save changes and deploy.

After deployment, test:

- `https://YOUR-SERVICE.onrender.com/health`
- `https://YOUR-SERVICE.onrender.com/api/hash`

The second endpoint should return only the 64-character hash.

## Get the EXE hash on Windows

Open CMD and run:

```cmd
certutil -hashfile "C:\path\to\YourApp.exe" SHA256
```

Copy the 64-character hexadecimal result into Render's `EXE_SHA256` environment variable.

## Update after a new build

Every time you rebuild the EXE:

1. Calculate the new EXE SHA-256.
2. Update the `EXE_SHA256` environment variable in Render.
3. Save/redeploy the service.
4. Ensure the C# application's `HashUrl` points to `https://YOUR-SERVICE.onrender.com/api/hash`.

## Important security notes

- Keep any server secrets out of source code and GitHub.
- This basic endpoint intentionally returns the hash publicly. Anyone who can access it can read the hash.
- HTTPS protects data in transit, but a plain hash endpoint does not authenticate the server response cryptographically. For stronger tamper resistance, use a signed manifest (for example, RSA signature verification in the client) and code signing.
- A hash check is an integrity check, not a guarantee that a modified client cannot be patched to skip verification.
