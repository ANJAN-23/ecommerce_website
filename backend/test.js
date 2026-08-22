import tls from "tls";

const socket = tls.connect({
    host: "smtp.gmail.com",
    port: 465,
    servername: "smtp.gmail.com",
    rejectUnauthorized: true
});

socket.on("secureConnect", () => {
    console.log("TLS connection successful");
    console.log("Authorized:", socket.authorized);
    console.log("Authorization error:", socket.authorizationError);
    socket.end();
});

socket.on("error", (err) => {
    console.error("TLS connection failed:");
    console.error(err);
});