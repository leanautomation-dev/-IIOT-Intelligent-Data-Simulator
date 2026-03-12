FROM node:18-bookworm

ARG NODE_SNAP=false

RUN apt-get update && apt-get install -y dos2unix

# Change working directory
WORKDIR /usr/src/app


ADD . /usr/src/app
# Set working directory
RUN npm install

# Expose port
EXPOSE 26543

# Start the server
CMD [ "npm", "start" ]