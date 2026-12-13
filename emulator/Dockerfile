# Firebase-emulatorerna kräver Java, som inte finns installerat lokalt.
FROM node:22-trixie-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends openjdk-21-jre-headless \
  && apt-get clean

RUN npm install -g firebase-tools@15.19.1

WORKDIR /app
