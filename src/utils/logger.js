export function Log(stack, level, packageName, message) {
    const logData = {
        stack: stack,
        level: level,
        package: packageName,
        message: message,
        timestamp: new Date().toISOString()
    };

    fetch("http://20.244.56.144/evaluation-service/log", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(logData)
    })
    .then(response => response.json())
    .then(data => {
        console.log("Log sent successfully:", data);
    })
    .catch(error => {
        console.error("Error sending log:", error);
    });
}
