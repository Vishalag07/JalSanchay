# ngrok Setup for RTRWH Application

## Current Configuration Issues
The ngrok tunnel needs to properly forward both frontend and API requests.

## Solution Steps

### 1. Stop Current ngrok
```bash
# Kill any existing ngrok processes
pkill ngrok
```

### 2. Start ngrok with Proper Configuration
```bash
# Start ngrok tunnel for port 3000 (frontend)
ngrok http 3000 --host-header=rewrite
```

### 3. Update ngrok Configuration (if needed)
Create `ngrok.yml` in your home directory:
```yaml
version: "2"
authtoken: YOUR_NGROK_AUTH_TOKEN
tunnels:
  rtrwh:
    proto: http
    addr: 3000
    host_header: rewrite
    inspect: false
```

### 4. Test the Configuration
1. Access your ngrok URL (e.g., `https://uncontemporary-cordately-eilene.ngrok-free.dev`)
2. Check browser console for any CORS errors
3. Try login functionality

## Alternative: Use ngrok with Custom Domain
```bash
ngrok http 3000 --host-header=rewrite --region=us
```

## Troubleshooting
- Ensure ngrok is forwarding to port 3000 (not 80)
- Check that the tunnel is active in ngrok dashboard
- Verify no firewall is blocking the connection
