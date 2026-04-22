module.exports = {
  apps : [{
    name   : "resume-guide-backend",
    script : "./index.js",
    watch  : true,
    env: {
      NODE_ENV: "development",
      PORT: 5000
    },
    env_production: {
      NODE_ENV: "production",
      PORT: 8080
    }
  }]
}
