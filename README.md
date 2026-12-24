# Capacitor Camera Practice

A small Android app built with React, TypeScript and Capacitor. It opens the phone camera, shows the photo, and simulates uploading it with loading, error and retry states.

## Features

| Feature | Details |
|---|---|
| Camera capture | Takes a photo with the device camera using the Capacitor Camera plugin |
| Photo preview | Shows the photo in the app right after it is taken |
| Upload states | Simulated upload with loading, error and retry states |

## Tech stack

React, TypeScript, Vite, Capacitor, Android Studio

## Run it in the browser

```
npm install
npm run dev
```

## Run it on Android

```
npm run build
npx cap sync android
npx cap open android
```

Then click Run in Android Studio to launch the app on an emulator or a phone.

## Status

Practice project. The upload is simulated for now, so no photos are sent to a server.
