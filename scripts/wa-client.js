import fs from 'fs'
import { WaClient, createStore } from 'zapo-js'
import { createSqliteStore } from '@zapo-js/store-sqlite'
import qrcode from 'qrcode-terminal'

fs.mkdirSync('.auth', { recursive: true })

const client = new WaClient({
    sessionId: 'meongbot',
    deviceOsDisplayName: 'MeongBot',
    store: createStore({
        backends: {
            sqlite: createSqliteStore({
                path: '.auth/state.sqlite',
                driver: 'auto'
            })
        },
        providers: {
            auth: 'sqlite',
            signal: 'sqlite',
            preKey: 'sqlite',
            session: 'sqlite',
            identity: 'sqlite',
            senderKey: 'sqlite',
            appState: 'sqlite',
            privacyToken: 'sqlite',
            messages: 'sqlite',
            threads: 'sqlite',
            contacts: 'sqlite'
        }
    })
})

client.on('auth_qr', ({ qr }) => {
    qrcode.generate(qr, { small: true })
})

client.on('message', async (event) => {
    const { key, message } = event
    const text = message?.conversation ?? message?.extendedTextMessage?.text
    if (text == 'test') {
        await client.message.send(key.remoteJid, "OK")
    }
})

export default client