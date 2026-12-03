import tls from "node:tls";

const hosts = [
  "www.sozorockfoundation.org",
  "health.sozorockfoundation.org",
  "ai-lab.sozorockfoundation.org",
  "cbcap.sozorockfoundation.org",
];

function verifyViewerConnection(host) {
  return new Promise((resolve, reject) => {
    // Offering only this group makes a successful handshake proof of hybrid key exchange.
    const socket = tls.connect({
      host,
      port: 443,
      servername: host,
      minVersion: "TLSv1.3",
      maxVersion: "TLSv1.3",
      ecdhCurve: "X25519MLKEM768",
      rejectUnauthorized: true,
    });
    const timeout = setTimeout(() => socket.destroy(new Error("TLS handshake timed out")), 15000);
    socket.once("error", reject);
    socket.once("secureConnect", () => {
      console.log(`${host} ${socket.getProtocol()} X25519MLKEM768, certificate verified`);
      resolve();
      socket.destroy();
    });
    socket.once("close", () => {
      clearTimeout(timeout);
      reject(new Error("Connection closed before completing the TLS handshake"));
    });
  });
}

const results = await Promise.allSettled(hosts.map(verifyViewerConnection));
for (const [index, result] of results.entries()) {
  if (result.status === "rejected") {
    console.error(`${hosts[index]}: ${result.reason.message}`);
    process.exitCode = 1;
  }
}
