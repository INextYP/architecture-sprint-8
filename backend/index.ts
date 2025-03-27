import dotenv from 'dotenv'
import cors from 'cors'
dotenv.config()

import express from 'express'
import jwt from 'jsonwebtoken'

const { SERVER_PORT, KEYCLOAK_URL, KEYCLOAK_REALM } = process.env;

const prothetic_user = "prothetic_user";

const app = express()
app.use(cors())
const port = Number(SERVER_PORT) || 3001

app.get('/reports', async (req, res) => {
    const token = req?.headers?.authorization?.split(' ')[1] as string;

    const keycloackUrl = `${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}`;

    const realmResponse = await fetch(keycloackUrl);

    const realmData = await realmResponse.json() as any;

    const tokenData = jwt.decode(token as string) as any;

    if (tokenData.realm_access.roles[0] !== prothetic_user) {
        res.status(401).json({ error: 'Unauthorized' });
    }

    try {
        jwt.verify(token, `-----BEGIN PUBLIC KEY-----\n${realmData.public_key}\n-----END PUBLIC KEY-----\n`, { algorithms: ['RS256'] });
    } catch (error) {
        res.status(403).json({ error: 'Unauthorized. Invalid token' });
        return
    }

    res.status(200).json({ reports: [{ id: Math.random(), name: 'Report 1' }, { id: Math.random(), name: 'Report 2' }] });
})

app.listen(port, () => {
    console.log(`  ➜ 🎸 Server is listening on port: ${port}`)
})
